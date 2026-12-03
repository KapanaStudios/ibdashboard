import Foundation
import PDFKit
import AppKit

guard CommandLine.arguments.count >= 3 else {
    fputs("Usage: render_pdf_pages.swift <input.pdf> <output_dir>\n", stderr)
    exit(1)
}

let inputURL = URL(fileURLWithPath: CommandLine.arguments[1])
let outputDir = URL(fileURLWithPath: CommandLine.arguments[2])

guard let doc = PDFDocument(url: inputURL) else {
    fputs("Failed to open PDF: \(inputURL.path)\n", stderr)
    exit(1)
}

try FileManager.default.createDirectory(at: outputDir, withIntermediateDirectories: true)

let scale: CGFloat = 2.0
let count = doc.pageCount

for i in 0..<count {
    guard let page = doc.page(at: i) else { continue }
    let bounds = page.bounds(for: .mediaBox)
    let width = max(1, Int(ceil(bounds.width * scale)))
    let height = max(1, Int(ceil(bounds.height * scale)))

    guard let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil,
        pixelsWide: width,
        pixelsHigh: height,
        bitsPerSample: 8,
        samplesPerPixel: 4,
        hasAlpha: true,
        isPlanar: false,
        colorSpaceName: .deviceRGB,
        bytesPerRow: 0,
        bitsPerPixel: 0
    ) else { continue }

    guard let ctx = NSGraphicsContext(bitmapImageRep: rep) else { continue }
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = ctx
    let cgCtx = ctx.cgContext
    cgCtx.setFillColor(NSColor.white.cgColor)
    cgCtx.fill(CGRect(x: 0, y: 0, width: width, height: height))
    cgCtx.scaleBy(x: scale, y: scale)
    cgCtx.translateBy(x: -bounds.origin.x, y: -bounds.origin.y)
    page.draw(with: .mediaBox, to: cgCtx)
    NSGraphicsContext.restoreGraphicsState()

    if let pngData = rep.representation(using: .png, properties: [:]) {
        let outFile = outputDir.appendingPathComponent("page-\(i + 1).png")
        try pngData.write(to: outFile)
    }
}

let meta: [String: Any] = ["pageCount": count]
let metaData = try JSONSerialization.data(withJSONObject: meta, options: [.prettyPrinted])
try metaData.write(to: outputDir.appendingPathComponent("meta.json"))
print("Rendered \(count) pages to \(outputDir.path)")
