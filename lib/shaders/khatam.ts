/* Eight-point star (khatam, the site's monogram) as a signed distance: the union of a
   square and the same square turned 45 degrees. Needs LYGIA's rotate2d. */
export const khatamGlsl = /* glsl */ `
#include "lygia/math/rotate2d.glsl"
float khatam(vec2 p, float r) {
  float a = max(abs(p.x), abs(p.y));
  vec2 q = rotate2d(0.7853982) * p;
  float b = max(abs(q.x), abs(q.y));
  return min(a, b) - r;
}
`
