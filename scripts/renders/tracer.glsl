#version 300 es
// A small path tracer for signed distance scenes. Each draw adds one sample to every pixel.
precision highp float;
precision highp int;
uniform vec2 uSize;
uniform int uFrame;
uniform int uDark;
uniform vec3 uTint; // color of the backdrop, and of the fill light in the dark version
out vec4 outColor;

uint seed;
float rnd() {
  seed = seed * 747796405u + 2891336453u;
  uint w = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
  return float((w >> 22u) ^ w) / 4294967295.0;
}
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float sdBox(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float sdCyl(vec3 p, float h, float r, float k) { vec2 d = vec2(length(p.xz) - r, abs(p.y) - h) + k; return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - k; }
float sdTorus(vec3 p, vec2 t) { return length(vec2(length(p.xz) - t.x, p.y)) - t.y; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)) - r; }
float sdEll(vec3 p, vec3 r) { float k0 = length(p / r), k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }

struct Mat { vec3 color; float rough; float metal; float glass; vec3 absorb; float coat; };
struct Hit { float d; int id; };
Hit un(Hit a, Hit b) { if (a.d < b.d) return a; return b; }
const Mat BASE = Mat(vec3(0.8), 0.5, 0.0, 0.0, vec3(0.0), 0.0);

//SCENE

vec3 backdrop() { return uDark == 1 ? vec3(0.03) + uTint * 0.03 : uTint; }
// A seamless paper sweep: the floor turns up into the wall.
float sweep(vec3 p) { float R = 6.0; vec3 q = p - vec3(0.0, R, -7.0); float c = R - length(q.yz); float floorD = p.y; float wall = p.z + 13.0; return q.y < 0.0 && q.z < 0.0 ? c : min(floorD, wall); }
Hit world(vec3 p) { return un(Hit(sweep(p), 0), scene(p)); }

// Studio light. Large softboxes, so that edges and metal have something to reflect.
float soft(vec3 d, vec3 c, vec3 u, vec3 v, vec2 size) { float t = dot(d, c); if (t <= 0.0) return 0.0; vec2 q = vec2(dot(d / t, u), dot(d / t, v)); vec2 e = smoothstep(size + 0.06, size - 0.06, abs(q)); return e.x * e.y; }
vec3 sky(vec3 d) {
  vec3 key = normalize(vec3(-0.75, 0.95, 0.55)), ku = normalize(cross(vec3(0,1,0), key)), kv = cross(key, ku);
  vec3 rim = normalize(vec3(0.95, 0.45, -0.35)), ru = normalize(cross(vec3(0,1,0), rim)), rv = cross(rim, ru);
  vec3 lef = normalize(vec3(-1.0, 0.25, -0.25)), lu = normalize(cross(vec3(0,1,0), lef)), lv = cross(lef, lu);
  vec3 fro = normalize(vec3(-0.35, 0.55, 1.0)), fu = normalize(cross(vec3(0,1,0), fro)), fv = cross(fro, fu);
  if (uDark == 1) {
    vec3 c = vec3(0.01) + uTint * 0.05 * smoothstep(-0.2, 1.0, d.y);
    c += vec3(1.0, 0.98, 0.95) * 4.6 * soft(d, normalize(vec3(-0.1, 1.0, 0.05)), vec3(1,0,0), vec3(0,0,1), vec2(0.6, 0.3));
    c += vec3(0.95, 0.97, 1.0) * 6.5 * soft(d, rim, ru, rv, vec2(0.13, 0.85));
    c += (uTint * 0.9 + 0.3) * 4.2 * soft(d, lef, lu, lv, vec2(0.14, 0.85));
    c += vec3(1.0, 0.98, 0.96) * 0.9 * soft(d, fro, fu, fv, vec2(0.5, 0.3)); // so that the front is not lost
    return c;
  }
  vec3 c = mix(vec3(0.5, 0.52, 0.55), vec3(0.95), smoothstep(-0.3, 0.9, d.y)) * 0.5;
  // Black flags on both sides: bright metal and glass need a dark edge to show their shape.
  c *= 1.0 - 0.9 * soft(d, normalize(vec3(0.75, 0.1, 0.7)), normalize(vec3(0.7, 0.0, -0.75)), vec3(0,1,0), vec2(0.22, 1.6));
  c *= 1.0 - 0.9 * soft(d, normalize(vec3(-0.95, 0.0, 0.1)), vec3(0,0,1), vec3(0,1,0), vec2(0.3, 0.55));
  c += vec3(1.0, 0.98, 0.95) * 4.9 * soft(d, key, ku, kv, vec2(0.5, 0.4));
  c += vec3(0.95, 0.98, 1.0) * 1.2 * soft(d, rim, ru, rv, vec2(0.25, 0.7));
  return c;
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.0006, -0.0006);
  return normalize(e.xyy * world(p + e.xyy).d + e.yyx * world(p + e.yyx).d + e.yxy * world(p + e.yxy).d + e.xxx * world(p + e.xxx).d);
}
vec3 cosine(vec3 n) { float a = 6.2831853 * rnd(), z = rnd() * 2.0 - 1.0; float r = sqrt(max(0.0, 1.0 - z * z)); return normalize(n + vec3(r * cos(a), r * sin(a), z) * 0.999); }
vec3 ggx(vec3 n, float rough) {
  float a = rough * rough, u = rnd(), phi = 6.2831853 * rnd(); float c = sqrt((1.0 - u) / (1.0 + (a * a - 1.0) * u)), s = sqrt(max(0.0, 1.0 - c * c));
  vec3 up = abs(n.y) < 0.99 ? vec3(0,1,0) : vec3(1,0,0), t = normalize(cross(up, n)), b = cross(n, t);
  return normalize(t * cos(phi) * s + b * sin(phi) * s + n * c);
}
float schlick(float c, float f0) { return f0 + (1.0 - f0) * pow(clamp(1.0 - c, 0.0, 1.0), 5.0); }

vec3 trace(vec3 ro, vec3 rd) {
  vec3 light = vec3(0.0), through = vec3(1.0);
  bool inside = false; vec3 absorb = vec3(0.0);
  for (int bounce = 0; bounce < 9; bounce++) {
    float t = 0.0; Hit h; bool found = false;
    for (int i = 0; i < 220; i++) {
      h = world(ro + rd * t); float d = inside ? -h.d : h.d;
      if (d < 0.0005 + 0.00012 * t) { found = true; break; }
      t += d * 0.82; if (t > 40.0) break;
    }
    if (!found) { light += through * sky(rd); break; }
    if (inside) through *= exp(-absorb * t);
    vec3 p = ro + rd * t, n = normalAt(p);
    Mat m = BASE;
    if (h.id == 0) { m.color = backdrop(); m.rough = 0.95; } else m = material(h.id, p, n);
    if (m.glass > 0.0) {
      vec3 N = inside ? -n : n; if (m.rough > 0.0) N = ggx(N, m.rough);
      float eta = inside ? m.glass : 1.0 / m.glass, c = clamp(-dot(rd, N), 0.0, 1.0); float f0 = pow((1.0 - m.glass) / (1.0 + m.glass), 2.0);
      vec3 r = refract(rd, N, eta);
      if (r == vec3(0.0) || rnd() < schlick(inside ? length(r) * abs(dot(r, N)) : c, f0)) { rd = reflect(rd, N); ro = p + N * 0.002; }
      else { rd = r; ro = p - N * 0.003; inside = !inside; absorb = m.absorb; through *= m.color; }
      continue;
    }
    if (dot(n, rd) > 0.0) n = -n;
    float c = clamp(-dot(rd, n), 0.0, 1.0);
    if (m.metal > 0.5) { vec3 H = ggx(n, m.rough); rd = reflect(rd, H); if (dot(rd, n) <= 0.0) break; through *= m.color + (1.0 - m.color) * pow(1.0 - c, 5.0); }
    else {
      float spec = m.coat > 0.0 ? schlick(c, 0.045) * m.coat * 1.0 + 0.0 : schlick(c, 0.035) * (1.0 - m.rough) * 0.8;
      if (rnd() < spec) { vec3 H = ggx(n, m.coat > 0.0 ? min(m.rough, 0.14) : m.rough); rd = reflect(rd, H); if (dot(rd, n) <= 0.0) break; }
      else { rd = cosine(n); through *= m.color; }
    }
    ro = p + n * 0.002;
    if (bounce > 3) { float q = max(through.r, max(through.g, through.b)); if (rnd() > q) break; through /= q; }
  }
  return min(light, vec3(12.0)); // no bright specks
}

void main() {
  seed = uint(gl_FragCoord.x) * 1973u + uint(gl_FragCoord.y) * 9277u + uint(uFrame) * 26699u + 1u;
  vec2 uv = (gl_FragCoord.xy + vec2(rnd(), rnd()) - 0.5 * uSize) / uSize.y;
  vec3 ro = CAM, ta = TARGET, f = normalize(ta - ro), r = normalize(cross(f, vec3(0,1,0))), u = cross(r, f);
  vec3 rd = normalize(f * LENS + r * uv.x + u * uv.y);
  float focus = length(ta - ro) / dot(rd, f) * FOCUS, a = 6.2831853 * rnd(), q = sqrt(rnd()) * APERTURE;
  vec3 off = (r * cos(a) + u * sin(a)) * q; rd = normalize(rd * focus - off); ro += off;
  outColor = vec4(trace(ro, rd), 1.0);
}
