import Foundation
import JavaScriptCore

struct MathCheckItem: Decodable {
    let id: String
    let text: String
    let mode: String?
}

struct MathCheckIssue: Encodable {
    let id: String
    let kind: String
    let detail: String
}

guard CommandLine.arguments.count >= 2 else {
    fputs("Usage: render_math_check <path/to/math-renderer.js>\n", stderr)
    exit(2)
}

let rendererPath = CommandLine.arguments[1]
guard let rendererJS = try? String(contentsOfFile: rendererPath, encoding: .utf8) else {
    fputs("Failed to read math-renderer.js at \(rendererPath)\n", stderr)
    exit(2)
}

guard let ctx = JSContext() else {
    fputs("Failed to create JSContext\n", stderr)
    exit(2)
}

var jsError: String?
ctx.exceptionHandler = { _, exc in
    jsError = exc?.toString() ?? "Unknown JS exception"
}

ctx.evaluateScript("var window = this;")
ctx.evaluateScript(rendererJS)
if let err = jsError {
    fputs("JS eval error: \(err)\n", stderr)
    exit(2)
}

guard let physicsMath = ctx.objectForKeyedSubscript("PhysicsMath"),
      let formatFn = physicsMath.objectForKeyedSubscript("formatRichText"),
      let blockFn = physicsMath.objectForKeyedSubscript("renderBlock"),
      !formatFn.isUndefined,
      !blockFn.isUndefined else {
    fputs("window.PhysicsMath.formatRichText or renderBlock not found\n", stderr)
    exit(2)
}

let inputData = FileHandle.standardInput.readDataToEndOfFile()
guard let items = try? JSONDecoder().decode([MathCheckItem].self, from: inputData) else {
    fputs("Invalid JSON input on stdin\n", stderr)
    exit(2)
}

let placeholderRe = try! NSRegularExpression(pattern: "@@(?:MATH_\\d+|TABLE_\\d+|ESC_DOLLAR)@@")
let htmlTagRe = try! NSRegularExpression(pattern: "<[^>]+>")
let rawCmdRe = try! NSRegularExpression(pattern: "\\\\[a-zA-Z]{2,}")
let leakedMacroSpanRe = try! NSRegularExpression(
    pattern: "<span class=\"math-text\">(underline|hspace|vspace|xrightarrow|xleftarrow|xrightleftharpoons|underset|overset|bullet|bigl|bigr|Big|big|triangle|lvert|rvert|limits|setminus|textbf|textit|mathrm|frac|dfrac|tfrac|sqrt|text)</span>"
)

func firstMatch(_ re: NSRegularExpression, in str: String) -> String? {
    let range = NSRange(str.startIndex..., in: str)
    guard let m = re.firstMatch(in: str, range: range),
          let r = Range(m.range, in: str) else { return nil }
    return String(str[r])
}

func stripTags(_ html: String) -> String {
    let range = NSRange(html.startIndex..., in: html)
    return htmlTagRe.stringByReplacingMatches(in: html, range: range, withTemplate: " ")
}

func countChar(_ c: Character, in str: String) -> Int {
    return str.reduce(0) { $0 + ($1 == c ? 1 : 0) }
}

var issues: [MathCheckIssue] = []

for item in items {
    jsError = nil
    let isBlock = (item.mode == "block")
    let fn = isBlock ? blockFn : formatFn
    guard let renderedVal = fn.call(withArguments: [item.text]) else {
        issues.append(MathCheckIssue(id: item.id, kind: "js_exception", detail: jsError ?? "nil result"))
        continue
    }
    if let err = jsError {
        issues.append(MathCheckIssue(id: item.id, kind: "js_exception", detail: err))
        continue
    }
    let html = renderedVal.toString() ?? ""
    if let ph = firstMatch(placeholderRe, in: html) {
        issues.append(MathCheckIssue(id: item.id, kind: "leftover_placeholder", detail: ph))
    }
    if let leaked = firstMatch(leakedMacroSpanRe, in: html) {
        issues.append(MathCheckIssue(id: item.id, kind: "leaked_macro_span", detail: leaked))
    }
    let visible = stripTags(html)
    // Skip checking code blocks for backslash commands (e.g. Python/Java \n, \t)
    if !item.id.hasPrefix("ib-computer-science-presenter/") {
        if let rawCmd = firstMatch(rawCmdRe, in: visible) {
            issues.append(MathCheckIssue(id: item.id, kind: "raw_backslash_cmd", detail: rawCmd))
        }
    }
    // Check unrendered $ signs only in rich text mode (block mode expects raw LaTeX)
    if !isBlock {
        let rawEscapedDollars = item.text.components(separatedBy: "\\$").count - 1
        let visibleDollars = countChar("$", in: visible)
        if visibleDollars > rawEscapedDollars {
            let snippet = visible.trimmingCharacters(in: .whitespacesAndNewlines).prefix(90)
            issues.append(MathCheckIssue(id: item.id, kind: "unrendered_dollar", detail: String(snippet)))
        }
    }
}

let encoder = JSONEncoder()
if let out = try? encoder.encode(issues), let str = String(data: out, encoding: .utf8) {
    print(str)
} else {
    fputs("Failed to encode output JSON\n", stderr)
    exit(2)
}
