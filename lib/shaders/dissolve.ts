import { resolveLygia } from "@/lib/lygia"

/* The client index's screenshot change: the next screenshot prints in through a simplex
   fBm field, like ink taking on paper, with a thin accent front where it is taking.
   Both pictures are fitted the way the CSS fits them (cover, anchored to the top). */
const source = /* glsl */ `
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform vec2 u_fromFit;
uniform vec2 u_toFit;
uniform vec2 u_resolution;
uniform float u_progress;
uniform float u_seed;
uniform vec3 u_accent;

#define FBM_OCTAVES 4
#include "lygia/generative/fbm.glsl"

// object-fit: cover; object-position: top. fit = the share of the image's width and height on show
vec2 coverTop(vec2 uv, vec2 fit) {
  return vec2(0.5 + (uv.x - 0.5) * fit.x, 1.0 - (1.0 - uv.y) * fit.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;

  float n = fbm(vec3(uv * vec2(3.2 * aspect, 3.2), u_seed)) * 0.5 + 0.5;
  float p = u_progress * 1.24 - 0.12;
  float taken = smoothstep(n - 0.015, n + 0.015, p);
  float front = (1.0 - smoothstep(0.0, 0.035, abs(p - n))) * (1.0 - step(1.0, u_progress));

  vec3 a = texture2D(u_from, coverTop(uv, u_fromFit)).rgb;
  vec3 b = texture2D(u_to, coverTop(uv, u_toFit)).rgb;
  vec3 col = mix(mix(a, b, taken), u_accent, front * 0.9);

  gl_FragColor = vec4(col, 1.0);
}
`

export const dissolveFrag = () => resolveLygia("dissolve", source)
