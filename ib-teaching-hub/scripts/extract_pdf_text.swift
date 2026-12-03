#!/usr/bin/env swift
// Zero-dependency macOS PDFKit text & page-image extractor.
// Usage:
//   swift extract_pdf_text.swift <input.pdf> <output.txt>

import Foundation
import PDFKit

let args = CommandLine.arguments
guard args.count >= 3 else {
    fputs("Usage: swift extract_pdf_text.swift <input.pdf> <output.txt>\n", stderr)
    exit(1)
}

let pdfUrl = URL(fileURLWithPath: args[1])
guard let doc = PDFDocument(url: pdfUrl) else {
    fputs("Error: could not open PDF \(args[1])\n", stderr)
    exit(1)
}

var out = "=== PAGES: \(doc.pageCount) ===\n"
for i in 0..<doc.pageCount {
    guard let page = doc.page(at: i) else { continue }
    let text = page.string ?? ""
    out += "\n--- PAGE \(i + 1) ---\n" + text + "\n"
}

do {
    try out.write(toFile: args[2], atomically: true, encoding: .utf8)
    print("Extracted \(doc.pageCount) pages to \(args[2])")
} catch {
    fputs("Error writing output: \(error)\n", stderr)
    exit(1)
}
