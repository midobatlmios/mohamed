/* Any CSS colour (rgb, lab, oklch...) → sRGB [0..1] triple, by painting one pixel.
   Computed styles report modern colours as lab()/oklch(), so parsing numbers is not enough. */
let probe: CanvasRenderingContext2D | null = null
export function rgb(css: string): [number, number, number] {
  probe ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })
  if (!probe) return [0, 0, 0]
  probe.clearRect(0, 0, 1, 1)
  probe.fillStyle = css
  probe.fillRect(0, 0, 1, 1)
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}
