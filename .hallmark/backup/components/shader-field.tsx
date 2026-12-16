"use client"

import { useEffect, useRef } from "react"

const vert = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"

/* Rough sRGB "rgb(r, g, b)" → [0..1] triple */
function rgb(css: string): [number, number, number] {
  const m = css.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0]
  return [m[0] / 255, m[1] / 255, m[2] / 255]
}

/**
 * WebGL canvas drawn behind content; CSS places and sizes it. Draws only while on screen;
 * with reduced motion it draws one still frame. If WebGL is missing, nothing shows.
 * Colours come from the canvas's own CSS: `background-color` is the base, `color` the
 * accent, so light/dark stays in the stylesheet. The pointer is tracked over the closest
 * `track` ancestor (default: the parent).
 */
export function ShaderField({ frag, cell = 64, className, track }: { frag: string; cell?: number; className?: string; track?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const host = (track && canvas.closest<HTMLElement>(track)) || canvas.parentElement!
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader")
      return s
    }
    const prog = gl.createProgram()!
    try {
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert))
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link")
    } catch (e) {
      console.warn("ShaderField:", e)
      return
    }
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    const u = (n: string) => gl.getUniformLocation(prog, n)
    const uRes = u("u_resolution"), uTime = u("u_time"), uPointer = u("u_pointer"), uHover = u("u_hover")
    const uCell = u("u_cell"), uInk = u("u_ink"), uAccent = u("u_accent")

    const still = matchMedia("(prefers-reduced-motion: reduce)")
    const dark = matchMedia("(prefers-color-scheme: dark)")
    let dpr = 1
    const colours = () => {
      const cs = getComputedStyle(canvas)
      gl.uniform3fv(uInk, rgb(cs.backgroundColor))
      gl.uniform3fv(uAccent, rgb(cs.color))
    }
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5)
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr)
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uRes, w, h)
      gl.uniform1f(uCell, cell * dpr)
    }

    // Pointer glow eases toward its target rather than snapping
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, h: 0, th: 0 }
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      ptr.tx = (e.clientX - r.left) * dpr
      ptr.ty = (r.bottom - e.clientY) * dpr
      if (!ptr.th) { ptr.x = ptr.tx; ptr.y = ptr.ty }
      ptr.th = 1
    }
    const onLeave = () => { ptr.th = 0 }

    const t0 = performance.now()
    let raf = 0, visible = false, shown = false
    const draw = (now: number) => {
      const k = 0.08
      ptr.x += (ptr.tx - ptr.x) * k; ptr.y += (ptr.ty - ptr.y) * k; ptr.h += (ptr.th - ptr.h) * 0.05
      gl.uniform1f(uTime, still.matches ? 12 : (now - t0) / 1000)
      gl.uniform2f(uPointer, ptr.x, ptr.y)
      gl.uniform1f(uHover, still.matches ? 0 : ptr.h)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!shown) { shown = true; canvas.classList.add("is-on") }
    }
    const running = () => visible && !document.hidden && !still.matches
    const loop = (now: number) => { draw(now); raf = running() ? requestAnimationFrame(loop) : 0 }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    // Draw now (so a still frame never waits on rAF), then keep going while on screen
    const update = () => { stop(); draw(performance.now()); if (running()) raf = requestAnimationFrame(loop) }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update() })
    const ro = new ResizeObserver(() => { size(); update() })
    const onVis = update
    const onScheme = () => { colours(); update() }

    size(); colours()
    io.observe(canvas); ro.observe(canvas)
    host.addEventListener("pointermove", onMove)
    host.addEventListener("pointerleave", onLeave)
    document.addEventListener("visibilitychange", onVis)
    dark.addEventListener("change", onScheme)
    still.addEventListener("change", onScheme)

    return () => {
      stop(); io.disconnect(); ro.disconnect()
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
      document.removeEventListener("visibilitychange", onVis)
      dark.removeEventListener("change", onScheme)
      still.removeEventListener("change", onScheme)
      // Free the program but keep the context: the same canvas may mount again (React dev remounts)
      gl.deleteProgram(prog)
    }
  }, [frag, cell, track])

  return <canvas ref={ref} className={className ? `cv-fx ${className}` : "cv-fx"} aria-hidden />
}
