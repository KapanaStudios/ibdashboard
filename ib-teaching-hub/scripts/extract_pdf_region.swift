#!/usr/bin/env swift
// Zero-dependency macOS PDFKit figure cropper for extracting raster graphs/diagrams
// from local IB Past Paper PDFs into past-papers/assets/.
//
// Usage:
//   swift extract_pdf_region.swift <input.pdf> <1-based-page> <xNorm> <yNormTop> <wNorm> <hNorm> <output.png> [dpi]
// Example:
//   swift extract_pdf_region.swift paper.pdf 7 0.25 0.12 0.55 0.35 fig.png 220

import AppKit
import Foundation
import PDFKit

let args = CommandLine.arguments
guard args.count >= 8 else {
    fputs("Usage: swift extract_pdf_region.swift <input.pdf> <page1Based> <xNorm> <yNormTop> <wNorm> <hNorm> <output.png> [dpi]\n", stderr)
    exit(1)
}

let pdfPath = args[1]
guard let pageNum = Int(args[2]), pageNum >= 1,
      let xNorm = Double(args[3]),
      let yNormTop = Double(args[4]),
      let wNorm = Double(args[5]),
      let hNorm = Double(args[6]) else {
    fputs("Error: invalid numeric arguments.\n", stderr)
    exit(1)
}
let outPath = args[7]
let dpi = args.count >= 9 ? (Double(args[8]) ?? 220.0) : 220.0
let scale = CGFloat(dpi / 72.0)

let pdfUrl = URL(fileURLWithPath: pdfPath)
guard let doc = PDFDocument(url: pdfUrl), let page = doc.page(at: pageNum - 1) else {
    fputs("Error: could not open PDF or page \(pageNum).\n", stderr)
    exit(1)
}

let bounds = page.bounds(for: .mediaBox)
let fullW = Int(round(bounds.width * scale))
let fullH = Int(round(bounds.height * scale))

let colorSpace = CGColorSpaceCreateDeviceRGB()
guard let ctx = CGContext(
    data: nil,
    width: fullW,
    height: fullH,
    bitsPerComponent: 8,
    bytesPerRow: 0,
    space: colorSpace,
    bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
) else {
    fputs("Error: failed to create graphics context.\n", stderr)
    exit(1)
}

ctx.setFillColor(NSColor.white.cgColor)
ctx.fill(CGRect(x: 0, y: 0, width: fullW, height: fullH))
ctx.scaleBy(x: scale, y: scale)
page.draw(with: .mediaBox, to: ctx)

guard let fullImage = ctx.makeImage() else {
    fputs("Error: failed to render PDF page.\n", stderr)
    exit(1)
}

let cropRect = CGRect(
    x: round(xNorm * Double(fullW)),
    y: round(yNormTop * Double(fullH)),
    width: round(wNorm * Double(fullW)),
    height: round(hNorm * Double(fullH))
).intersection(CGRect(x: 0, y: 0, width: fullW, height: fullH))

guard let cropped = fullImage.cropping(to: cropRect) else {
    fputs("Error: crop rectangle invalid.\n", stderr)
    exit(1)
}

let rep = NSBitmapImageRep(cgImage: cropped)
guard let pngData = rep.representation(using: .png, properties: [:]) else {
    fputs("Error: failed to encode PNG.\n", stderr)
    exit(1)
}

do {
    let outUrl = URL(fileURLWithPath: outPath)
    try FileManager.default.createDirectory(at: outUrl.deletingLastPathComponent(), withIntermediateDirectories: true)
    try pngData.write(to: outUrl)
    print("Saved cropped figure to \(outPath) (\(cropped.width)x\(cropped.height)px)")
} catch {
    fputs("Error writing PNG: \(error)\n", stderr)
    exit(1)
}
