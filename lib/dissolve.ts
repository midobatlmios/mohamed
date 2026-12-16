import { rgb } from "@/lib/css-color"

const vert = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"

export type Dissolve = { play: (from: HTMLImageElement, to: HTMLImageElement) => boolean; stop: () => void; dispose: () => void }

/**
 * Drives the LYGIA dissolve (lib/shaders/dissolve.ts) on a canvas laid over the preview's
 * screenshots. `play` returns false when it cannot run (no WebGL, an image not loaded yet),
 * and the CSS cross-fade underneath does the change instead. The canvas shows only while a
 * change runs (`.is-dissolving`); its CSS `color` is the accent of the printing front.
 */
export function createDissolve(canvas: HTMLCanvasElement, frag: string, duration = 450): Dissolve | null {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" })
  if (!gl) return null

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader")
    return sh
  }
  const prog = gl.createProgram()!
  try {
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link")
  } catch (e) {
    console.warn("Dissolve:", e)
    return null
  }
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const u = (n: string) => gl.getUniformLocation(prog, n)
  const uFromFit = u("u_fromFit"), uToFit = u("u_toFit"), uRes = u("u_resolution"), uProgress = u("u_progress"), uSeed = u("u_seed"), uAccent = u("u_accent")
  gl.uniform1i(u("u_from"), 0)
  gl.uniform1i(u("u_to"), 1)

  const textures = [gl.createTexture(), gl.createTexture()]
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  const upload = (unit: number, img: HTMLImageElement) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, textures[unit])
    // Screenshots are not powers of two: no mipmaps, clamped edges
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
  }
  // The share of the image's width and height that object-fit: cover shows in a w x h box
  const fit = (img: HTMLImageElement, w: number, h: number): [number, number] => {
    const box = w / h, pic = img.naturalWidth / img.naturalHeight
    return pic > box ? [box / pic, 1] : [1, pic / box]
  }

  let raf = 0
  const stop = () => { cancelAnimationFrame(raf); raf = 0; canvas.classList.remove("is-dissolving") }

  const play = (from: HTMLImageElement, to: HTMLImageElement) => {
    stop()
    if (!from.complete || !from.naturalWidth || !to.complete || !to.naturalWidth) return false
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr)
    if (!w || !h) return false
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    gl.viewport(0, 0, w, h)
    gl.uniform2f(uRes, w, h)
    try { upload(0, from); upload(1, to) } catch { return false }
    gl.uniform2fv(uFromFit, fit(from, w, h))
    gl.uniform2fv(uToFit, fit(to, w, h))
    gl.uniform1f(uSeed, Math.random() * 100)
    gl.uniform3fv(uAccent, rgb(getComputedStyle(canvas).color))

    const t0 = performance.now()
    const frame = (now: number) => {
      const t = Math.min(1, (now - t0) / duration)
      gl.uniform1f(uProgress, 1 - Math.pow(1 - t, 3)) // ease-out
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = t < 1 ? requestAnimationFrame(frame) : (stop(), 0)
    }
    frame(t0) // first frame now, so the canvas never shows an empty buffer
    canvas.classList.add("is-dissolving")
    return true
  }

  return { play, stop, dispose: () => { stop(); gl.deleteProgram(prog); textures.forEach((t) => gl.deleteTexture(t)) } }
}
