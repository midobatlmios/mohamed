import { resolveLygia } from "@/lib/lygia"
import { khatamGlsl } from "@/lib/shaders/khatam"

/* The contact card's field: a lattice of eight-point stars (khatam, the site's monogram)
   drawn as thin accent guides on transparent ground (Studio: orange is lines only, never a wash), which simplex fBm slowly reveals, brightest on the right, away from the text, and
   under the pointer. Colours come from the card's own CSS, so it follows light/dark. */
const source = /* glsl */ `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_hover;
uniform float u_cell;
uniform vec3 u_accent;

#define FBM_OCTAVES 4
#include "lygia/generative/fbm.glsl"
#include "lygia/generative/random.glsl"
${khatamGlsl}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / u_resolution;

  vec2 g = frag / u_cell;
  vec2 id = floor(g);
  vec2 p = fract(g) - 0.5;
  float px = 1.0 / u_cell;

  float d = khatam(p, 0.3);
  float line = 1.0 - smoothstep(0.0, px * 1.5, abs(d) - px * 0.4);
  float inside = 1.0 - smoothstep(-px, px, d);

  // Slow drifting field that decides which stars show
  vec2 np = frag / u_resolution.y * 1.5;
  float n = fbm(vec3(np, u_time * 0.045)) * 0.5 + 0.5;

  // Text sits on the left: keep that side calm
  float side = smoothstep(0.2, 0.95, uv.x);

  vec2 dp = (frag - u_pointer) / u_resolution.y;
  float glow = u_hover * exp(-dot(dp, dp) * 9.0);

  float reveal = smoothstep(0.42, 0.78, n) * (0.1 + 0.9 * side) + glow;
  float pulse = 0.55 + 0.45 * sin(u_time * 0.7 + random(id) * 6.2831853);

  // Transparent ground: the card's own CSS background shows through, in either colour mode
  float a = clamp(line * reveal * 0.6 + inside * reveal * pulse * 0.07, 0.0, 1.0);
  gl_FragColor = vec4(u_accent, a);
}
`

export const zelligeFrag = () => resolveLygia("zellige", source)
