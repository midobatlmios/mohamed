import { resolveLygia } from "@/lib/lygia"
import { khatamGlsl } from "@/lib/shaders/khatam"

/* The hero's construction (Studio theme): a lattice of eight-point stars drawn as thin
   accent guides on transparent ground across the whole hero, so the dot-grid proof shows
   through. Simplex fBm keeps a few drawn on the portrait's side; the pointer, anywhere over
   the hero, draws the ones near it, with a ragged fBm edge. Orange is lines only. */
const source = /* glsl */ `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_hover;
uniform float u_cell;
uniform vec3 u_ink;
uniform vec3 u_accent;

#define FBM_OCTAVES 3
#include "lygia/generative/fbm.glsl"
${khatamGlsl}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / u_resolution;
  vec2 c = frag / u_resolution.y;

  float n = fbm(vec3(c * 2.2, u_time * 0.04)) * 0.5 + 0.5;

  vec2 g = frag / u_cell;
  vec2 p = fract(g) - 0.5;
  float px = 1.0 / u_cell;
  float line = 1.0 - smoothstep(0.0, px * 1.2, abs(khatam(p, 0.3)) - px * 0.35);

  // At rest: a few stars come and go on the portrait's side, clear of the name
  float side = smoothstep(0.52, 0.64, uv.x);
  float rest = smoothstep(0.5, 0.74, n) * 0.4 * side;

  // The pointer draws the stars around it, wherever it is over the hero
  vec2 dp = (frag - u_pointer) / u_resolution.y;
  float near = u_hover * smoothstep(0.0, 1.0, exp(-dot(dp, dp) * 9.0) * (0.7 + 0.8 * n));

  float drawn = clamp(rest + near, 0.0, 1.0);
  gl_FragColor = vec4(u_accent, line * drawn * 0.85);
}
`

export const auraFrag = () => resolveLygia("aura", source)
