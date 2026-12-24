import Foundation
import AppKit

func renderSVG(inputPath: String, outputPath: String, scale: CGFloat = 2.0) -> Bool {
    let inputURL = URL(fileURLWithPath: inputPath)
    guard let raw = try? String(contentsOf: inputURL, encoding: .utf8) else {
        fputs("Failed to read SVG: \(inputPath)\n", stderr)
        return false
    }
    // Replace currentColor with crisp dark ink so theme-aware SVGs render visibly on white background
    let normalized = raw.replacingOccurrences(of: "currentColor", with: "#111827")
    guard let data = normalized.data(using: .utf8),
          let image = NSImage(data: data) else {
        fputs("Failed to decode SVG via NSImage: \(inputPath)\n", stderr)
        return false
    }

    let size = image.size
    let width = max(1, Int(ceil(size.width * scale)))
    let height = max(1, Int(ceil(size.height * scale)))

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
    ) else {
        fputs("Failed to allocate bitmap for: \(inputPath)\n", stderr)
        return false
    }

    guard let ctx = NSGraphicsContext(bitmapImageRep: rep) else {
        fputs("Failed to create graphics context for: \(inputPath)\n", stderr)
        return false
    }

    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = ctx
    let cgCtx = ctx.cgContext
    cgCtx.setFillColor(NSColor.white.cgColor)
    cgCtx.fill(CGRect(x: 0, y: 0, width: width, height: height))
    cgCtx.scaleBy(x: scale, y: scale)
    image.draw(
        in: NSRect(x: 0, y: 0, width: size.width, height: size.height),
        from: .zero,
        operation: .sourceOver,
        fraction: 1.0
    )
    NSGraphicsContext.restoreGraphicsState()

    guard let pngData = rep.representation(using: .png, properties: [:]) else {
        fputs("Failed to encode PNG for: \(inputPath)\n", stderr)
        return false
    }

    let outputURL = URL(fileURLWithPath: outputPath)
    do {
        try FileManager.default.createDirectory(
            at: outputURL.deletingLastPathComponent(),
            withIntermediateDirectories: true
        )
        try pngData.write(to: outputURL)
        return true
    } catch {
        fputs("Failed to write PNG \(outputPath): \(error)\n", stderr)
        return false
    }
}

let args = CommandLine.arguments
if args.count >= 4 && args[1] == "--batch" {
    let outDir = args[2]
    try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
    var ok = 0
    var failed = 0
    for svgPath in args[3...] {
        let url = URL(fileURLWithPath: svgPath)
        let parent = url.deletingLastPathComponent().lastPathComponent
        let stem = url.deletingPathExtension().lastPathComponent
        let outPath = URL(fileURLWithPath: outDir).appendingPathComponent("\(parent)__\(stem).png").path
        if renderSVG(inputPath: svgPath, outputPath: outPath) {
            ok += 1
        } else {
            failed += 1
        }
    }
    print("Batch rendered: \(ok) ok, \(failed) failed -> \(outDir)")
    exit(failed == 0 ? 0 : 1)
} else if args.count >= 3 {
    let ok = renderSVG(inputPath: args[1], outputPath: args[2])
    if ok {
        print("Rendered: \(args[1]) -> \(args[2])")
        exit(0)
    }
    exit(1)
} else {
    fputs("Usage:\n  render_svg <input.svg> <output.png>\n  render_svg --batch <output_dir> <svg1> <svg2> ...\n", stderr)
    exit(1)
}
