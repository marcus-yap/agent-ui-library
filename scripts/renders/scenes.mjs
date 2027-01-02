/**
 * One object for each industry, as a signed distance scene. `light` is the color of the backdrop, and `dark` is
 * the color of the side light in the dark version (linear RGB). The object sits low in the frame, so that text
 * has room above it. See render.mjs.
 */
const camera = (cam, target, lens = 2, aperture = 0.015) => `
const vec3 CAM = vec3(${cam.map((n) => n.toFixed(3)).join(',')}); const vec3 TARGET = vec3(${target.map((n) => n.toFixed(3)).join(',')});
const float LENS = ${lens.toFixed(3)}; const float APERTURE = ${aperture.toFixed(4)}; const float FOCUS = 1.0;`;

export const SCENES = {
  // A ceramic bowl with five kinds of food, each in its own part.
  'restaurant-fast-casual': {
    light: [0.605, 0.624, 0.563], dark: [0.55, 0.8, 0.25],
    glsl: `${camera([0.5, 5.0, 5.9], [0, 1.15, -0.1], 1.95, 0.03)}
float part(vec2 q) { return floor((atan(q.y, q.x) + 3.14159 + 0.5) / 6.28318 * 5.0); }
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 1.45, 0); float r = length(q.xz);
  float bowl = smax(abs(length(q * vec3(1, 1.15, 1)) - 1.6) - 0.045, q.y + 0.25, 0.05); bowl = min(bowl, sdCyl(p - vec3(0, 0.07, 0), 0.07, 0.7, 0.03));
  Hit h = Hit(bowl * 0.85, 1);
  if (r > 1.75 || q.y > 0.5) return h;
  float base = -0.62 + 0.2 * (1.0 - r * r / 2.2); float k = mod(part(q.xz), 5.0); float d = 1e3; int id = 2 + int(k);
  float s = k < 0.5 ? 0.24 : k < 1.5 ? 0.15 : k < 2.5 ? 0.21 : k < 3.5 ? 0.085 : 0.3;
  for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
    vec2 c = floor(q.xz / s + 0.5) + vec2(a, b); vec3 j = vec3(hash(vec3(c, k)), hash(vec3(c, k + 3.0)), hash(vec3(c, k + 7.0))); vec2 o = (c + (j.xy - 0.5) * 0.45) * s;
    if (length(o) > 1.36) continue; float ko = mod(part(o), 5.0); if (ko != k) continue;
    vec3 v = q - vec3(o.x, base + j.z * s * 0.75, o.y); float e;
    if (k < 0.5) e = length(v) - 0.125 - 0.012 * sin(v.x * 40.0);
    else if (k < 1.5) e = length(v) - 0.083;
    else if (k < 2.5) { v.xz = rot(j.x * 3.0) * v.xz; v.xy = rot(j.y) * v.xy; e = sdBox(v, vec3(0.088), 0.022); }
    else if (k < 3.5) { v.xz = rot(j.x * 6.0) * v.xz; e = sdCapsule(v, vec3(-0.045, 0, 0), vec3(0.045, 0, 0), 0.021); }
    else { v.xz = rot(j.x * 6.0) * v.xz; v.y += 0.07 * sin(v.x * 24.0 + j.y * 9.0) * cos(v.z * 20.0); e = sdEll(v, vec3(0.21, 0.03, 0.17)) * 0.55; }
    d = min(d, e);
  }
  d = min(d, q.y - base + 0.02);
  return un(h, Hit(max(d * 0.72, length(q * vec3(1, 1.15, 1)) - 1.55), id));
}
Mat material(int id, vec3 p, vec3 n) {
  Mat m = BASE; float g = fbm(p * 14.0); m.rough = 0.4; m.coat = 0.35;
  if (id == 1) { m.color = vec3(0.82, 0.8, 0.75) - 0.25 * smoothstep(0.62, 0.7, noise(p * 46.0)); m.coat = 0.7; m.rough = 0.1; }
  else if (id == 2) m.color = mix(vec3(0.72, 0.47, 0.17), vec3(0.85, 0.64, 0.3), g); else if (id == 3) m.color = mix(vec3(0.13, 0.25, 0.035), vec3(0.24, 0.38, 0.09), g);
  else if (id == 4) { m.color = mix(vec3(0.14, 0.006, 0.03), vec3(0.3, 0.018, 0.06), g); m.coat = 0.8; } else if (id == 5) { m.color = vec3(0.86, 0.8, 0.68); m.coat = 0.15; }
  else { m.color = mix(vec3(0.02, 0.065, 0.018), vec3(0.075, 0.17, 0.045), fbm(p * 9.0)); m.coat = 0.5; }
  return m;
}`,
  },
  'restaurant-fast-food': {
    light: [0.658, 0.582, 0.460], dark: [1.0, 0.35, 0.08],
    glsl: `${camera([1.2, 2.2, 8.2], [0, 1.45, 0], 2.15, 0.03)}
Hit scene(vec3 p) {
  float r = length(p.xz), a = atan(p.x, p.z);
  Hit h = Hit(sdCyl(p - vec3(0, 0.24, 0), 0.23, 1.2, 0.17) + 0.012 * fbm(p * 5.0), 1);
  float patty = sdCyl(p - vec3(0, 0.62, 0), 0.155, 1.25, 0.12) + 0.075 * (fbm(p * 8.0) - 0.5) + 0.03 * (noise(p * 27.0) - 0.5); h = un(h, Hit(patty * 0.75, 2));
  vec3 c = p; c.xz = rot(0.62) * c.xz; c.y += 0.17 * smoothstep(0.95, 1.55, length(c.xz)); h = un(h, Hit(sdBox(c - vec3(0, 0.815, 0), vec3(1.08, 0.032, 1.08), 0.03) * 0.8, 3));
  h = un(h, Hit(sdCyl(p - vec3(0.02, 0.925, 0.02), 0.07, 1.14, 0.05), 4));
  float ruf = 0.085 * sin(a * 13.0 + 2.0 * noise(vec3(a * 3.0))) * smoothstep(0.8, 1.35, r) + 0.03 * sin(a * 31.0) * smoothstep(1.0, 1.35, r); float leaf = max(abs(p.y - 1.05 - ruf + 0.07 * smoothstep(1.0, 1.4, r)) - 0.02, r - 1.36 - 0.05 * sin(a * 7.0)); h = un(h, Hit(leaf * 0.45, 5));
  vec3 t = p - vec3(0, 1.1, 0); float dome = smax(sdEll(t, vec3(1.26, 0.9, 1.26)), -t.y, 0.16) + 0.014 * fbm(p * 4.0); h = un(h, Hit(dome * 0.9, 1));
  if (t.y > 0.25 && dome < 0.12) {
    vec3 u = normalize(t / vec3(1.26, 0.9, 1.26)); float el = asin(u.y); float row = floor(el / 0.17); float cnt = max(3.0, floor(6.28318 * cos((row + 0.5) * 0.17) / 0.25)); float w = 6.28318 / cnt; float az = atan(u.x, u.z) + hash(vec3(row, 1, 2)) * 6.0; float col = floor(az / w); vec2 j = vec2(hash(vec3(row, col, 3)), hash(vec3(row, col, 5))) - 0.5;
    if (hash(vec3(row, col, 9)) > 0.2) { vec2 f = vec2((fract(az / w) - 0.5 - j.x * 0.4) * w * cos(el), (fract(el / 0.17) - 0.5 - j.y * 0.4) * 0.17) * 1.1; f = rot(j.x * 5.0) * f; h = un(h, Hit(sdEll(vec3(f, dome), vec3(0.062, 0.036, 0.026)) * 0.6, 6)); }
  }
  return h;
}
Mat material(int id, vec3 p, vec3 n) {
  Mat m = BASE; float g = fbm(p * 6.0); m.rough = 0.45; m.coat = 0.3;
  if (id == 1) { float top = smoothstep(1.15, 1.75, p.y); m.color = mix(vec3(0.72, 0.42, 0.15), vec3(0.47, 0.17, 0.035), p.y > 1.0 ? top * 0.8 + 0.3 * g : 0.3 + 0.3 * g); m.coat = p.y > 1.0 ? 0.55 : 0.1; m.rough = 0.2; }
  else if (id == 2) { m.color = mix(vec3(0.045, 0.016, 0.008), vec3(0.17, 0.065, 0.03), fbm(p * 11.0)); m.coat = 0.7; m.rough = 0.3; }
  else if (id == 3) { m.color = vec3(0.82, 0.39, 0.05); m.coat = 0.45; m.rough = 0.25; } else if (id == 4) { m.color = vec3(0.6, 0.03, 0.012); m.coat = 0.9; }
  else if (id == 5) { m.color = mix(vec3(0.12, 0.25, 0.035), vec3(0.42, 0.52, 0.18), smoothstep(1.0, 1.4, length(p.xz)) * 0.5 + g * 0.5); m.coat = 0.5; } else { m.color = vec3(0.86, 0.72, 0.48); }
  return m;
}`,
  },
  'restaurant-bistro': {
    light: [0.612, 0.601, 0.582], dark: [0.9, 0.45, 0.25],
    glsl: `${camera([0.7, 2.3, 8.6], [0, 1.72, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 1.95, 0);
  float shell = max(max(sdEll(q, vec3(0.72, 0.98, 0.72)), q.y - 0.72), -sdEll(q, vec3(0.694, 0.954, 0.694)));
  float stem = sdCapsule(p, vec3(0, 0.06, 0), vec3(0, 1.0, 0), 0.042); float foot = max(sdEll(p, vec3(0.62, 0.075, 0.62)), -p.y);
  float glass = min(shell, smax(smin(smin(stem, foot, 0.14), sdEll(q, vec3(0.72, 0.98, 0.72)), 0.1), q.y + 0.9, 0.05));
  float wine = max(sdEll(q, vec3(0.688, 0.948, 0.688)), q.y + 0.09);
  return un(Hit(glass * 0.8, 1), Hit(wine * 0.9, 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.rough = 0.0; if (id == 1) { m.glass = 1.5; m.color = vec3(0.998); m.absorb = vec3(0.03, 0.015, 0.02); } else { m.glass = 1.34; m.color = vec3(1.0); m.absorb = vec3(0.75, 6.5, 5.2); } return m; }`,
  },
  // A sourdough loaf: rings of flour from the basket, and one deep cut.
  'bakery-cafe': {
    light: [0.643, 0.593, 0.574], dark: [1.0, 0.55, 0.25],
    glsl: `${camera([1.0, 3.3, 7.6], [0, 1.15, 0], 2.05, 0.03)}
float cut(vec3 p) { float x = p.x + 0.16 * sin(p.z * 1.5 + 0.4); float long_ = abs(x) - 0.1 * smoothstep(1.3, 0.3, abs(p.z)); float side = 1e3; for (int i = 0; i < 4; i++) { vec2 q = rot(0.75) * (vec2(abs(p.x) - 0.52, p.z + 0.62 - float(i) * 0.36)); side = min(side, max(abs(q.y) - 0.008, abs(q.x) - 0.27)); } return min(long_, side); }
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 0.66, 0); float d = smax(sdEll(q, vec3(1.42, 0.92, 1.36)), -(q.y + 0.64), 0.22);
  float c = cut(p); float up = smoothstep(0.1, 0.5, q.y);
  d += 0.11 * smoothstep(0.1, -0.05, c) * up - 0.05 * smoothstep(0.02, 0.1, c) * smoothstep(0.32, 0.12, c) * up;
  d += 0.035 * (fbm(p * 4.0) - 0.5) + 0.02 * (fbm(p * 17.0) - 0.5) - 0.008 * smoothstep(0.68, 0.8, noise(p * 24.0));
  return Hit(d * 0.7, 1);
}
Mat material(int id, vec3 p, vec3 n) {
  Mat m = BASE; float up = smoothstep(0.75, 1.15, p.y); float c = cut(p), g = fbm(p * 7.0); vec3 crust = mix(vec3(0.07, 0.022, 0.008), vec3(0.34, 0.125, 0.036), g + 0.12);
  float ring = smoothstep(0.15, 0.75, sin(length(p.xz * vec2(1.0, 1.04)) * 30.0) * 0.5 + 0.5 + 1.1 * (fbm(p * 15.0) - 0.5)); vec3 col = mix(crust, vec3(0.8, 0.71, 0.58), ring * 0.5 * smoothstep(0.35, 0.8, p.y) * smoothstep(0.0, 0.16, c));
  col = mix(col, mix(vec3(0.55, 0.29, 0.1), vec3(0.75, 0.5, 0.24), fbm(p * 22.0)), smoothstep(0.03, -0.05, c) * up); m.color = col; m.rough = 0.7; m.coat = 0.08; return m;
}`,
  },
  // One lock of hair that turns around itself.
  'hair-salon': {
    light: [0.620, 0.609, 0.635], dark: [0.65, 0.35, 1.0],
    glsl: `${camera([1.2, 3.0, 8.6], [0, 1.35, 0], 1.95, 0.03)}
vec2 lock_(vec3 p, out float along, out float turn) {
  float t = p.x; float amp = 0.44 * smoothstep(2.5, 0.4, abs(t)) + 0.05; float w = t * 2.25 + 0.5; vec3 c = vec3(t, 0.78 + amp * sin(w), amp * cos(w)); vec2 q = vec2(p.y - c.y, p.z - c.z);
  q = rot(-w) * q; float R = 0.37 * smoothstep(2.35, 1.0, t) * smoothstep(-2.5, -1.5, t) + 0.03; turn = atan(q.y * 0.62, q.x); along = t; return vec2(length(q * vec2(0.72, 1.35)) - R, R);
}
Hit scene(vec3 p) {
  float s, a; vec2 l = lock_(p, s, a); float strands = sin(a * 46.0 + 3.0 * noise(vec3(s * 1.4, a * 2.0, 1.0))) * 0.5 + 0.5; float clumps = noise(vec3(a * 5.0, s * 0.8, 4.0));
  float d = l.x + 0.012 * strands * smoothstep(0.0, 0.2, l.y) - 0.07 * clumps * l.y; d = max(d, abs(p.x) - 2.45);
  float band = max(l.x - 0.03, abs(p.x + 1.72) - 0.07);
  return un(Hit(d * 0.42, 1), Hit(band * 0.42, 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 2) { m.color = vec3(0.02); m.rough = 0.4; m.coat = 0.3; return m; } float s, a; lock_(p, s, a); float v = noise(vec3(a * 26.0, s * 0.7, 2.0)); m.color = mix(vec3(0.085, 0.026, 0.01), vec3(0.42, 0.16, 0.05), v * v * 1.2); m.rough = 0.3; m.coat = 1.0; return m; }`,
  },
  'dental-clinic': {
    light: [0.605, 0.650, 0.631], dark: [0.25, 0.85, 0.7],
    glsl: `${camera([1.4, 2.3, 6.9], [0, 1.45, 0], 2.05)}
vec3 brushSpace(vec3 p) { p -= vec3(0.12, 0.2, 0.0); p.xy = rot(-0.27) * p.xy; p.yz = rot(0.1) * p.yz; return p; }
Hit scene(vec3 p) {
  float cup = smax(sdCyl(p - vec3(0, 0.72, 0), 0.72, 0.66, 0.06), -sdCyl(p - vec3(0, 0.84, 0), 0.74, 0.585, 0.06), 0.03); Hit h = Hit(cup, 1);
  vec3 q = brushSpace(p); float w = mix(0.085, 0.055, smoothstep(1.2, 2.0, q.y)); float handle = sdCapsule(q * vec3(1, 1, 1.25), vec3(0, 0.1, 0), vec3(0, 2.15, 0), w); h = un(h, Hit(smin(handle, sdBox(q - vec3(0, 2.28, 0), vec3(0.085, 0.24, 0.045), 0.045), 0.08) * 0.85, 2));
  vec3 b = q - vec3(0, 2.29, 0.14); vec2 g = b.xy / 0.043; vec2 f = (fract(g) - 0.5) * 0.043; float br = max(length(f) - 0.016, sdBox(b, vec3(0.072, 0.19, 0.1 + 0.014 * sin(b.y * 42.0)), 0.01)); return un(h, Hit(br * 0.8, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.86, 0.87, 0.85); m.coat = 0.9; m.rough = 0.08; } else if (id == 2) { m.color = vec3(0.16, 0.25, 0.21); m.coat = 0.8; m.rough = 0.1; } else { m.color = vec3(0.9); m.rough = 0.5; } return m; }`,
  },
  'fitness-studio': {
    light: [0.597, 0.605, 0.616], dark: [0.1, 0.25, 1.0],
    glsl: `${camera([1.5, 2.0, 7.0], [0, 1.5, 0], 2.05)}
Hit scene(vec3 p) {
  p.xz = rot(0.35) * p.xz; vec3 c = p - vec3(0, 0.84, 0);
  float body = smax(length(c) - 0.86, -(p.y - 0.01), 0.1);
  vec2 q = vec2(p.x, p.y - 1.86); q.x *= mix(1.0, 0.82, smoothstep(-0.5, 0.35, q.y)); float ring = length(vec2(sdBox(vec3(q, 0), vec3(0.5, 0.5, 1), 0.36), p.z)) - 0.118;
  float d = smin(body, max(ring, 1.3 - p.y), 0.16); d += (fbm(p * 30.0) - 0.5) * 0.005;
  float face = length(p.xy - vec2(0, 0.86)); bool front = p.z > 0.0 && face < 0.46; if (front) d = max(d, p.z - 0.76);
  return Hit(d * 0.9, p.y > 1.56 ? 2 : front ? 3 : 1);
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; float g = fbm(p * 34.0);
  if (id == 2) { m.metal = 1.0; m.color = vec3(0.6, 0.59, 0.57); m.rough = 0.22 + 0.2 * g; } else { m.color = vec3(0.02) + 0.018 * g; m.rough = 0.38; m.coat = id == 3 ? 0.25 : 0.55; } return m; }`,
  },
  // Paper and one red pencil.
  'marketing-agency': {
    light: [0.593, 0.628, 0.666], dark: [1.0, 0.2, 0.12],
    glsl: `${camera([1.2, 4.0, 7.6], [0, 1.0, -0.1], 1.95, 0.03)}
float hexa(vec2 p, float r) { p = abs(p); return max(p.x * 0.866025 + p.y * 0.5, p.y) - r; }
Hit scene(vec3 p) {
  Hit h = Hit(1e3, 1);
  for (int i = 0; i < 6; i++) { vec3 q = p - vec3(0.05 * sin(float(i) * 4.0), 0.02 + float(i) * 0.034, 0.05 * cos(float(i) * 7.0)); q.xz = rot(0.25 + 0.05 * sin(float(i) * 2.7)) * q.xz; q.y -= i == 5 ? 0.16 * pow(clamp(length(max(vec2(q.x - 0.6, q.z - 0.5), 0.0)) * 1.2, 0.0, 1.0), 2.0) : 0.0; h = un(h, Hit(sdBox(q, vec3(1.3, 0.012, 1.3), 0.006) * 0.7, 1)); }
  vec3 q = p - vec3(-0.1, 0.345, 0.12); q.xz = rot(-0.72) * q.xz; q.yz = rot(0.5) * q.yz; float cone = (length(q.yz) - (1.95 - q.x) * 0.245) * 0.95; float tip = max(hexa(q.yz, 0.135), cone);
  float body = max(tip, -q.x - 1.55); h = un(h, Hit(body, q.x > 1.84 ? 4 : cone > -0.006 && q.x > 1.15 ? 3 : 2));
  vec3 e = q + vec3(1.66, 0, 0); float fer = max(length(e.yz) - 0.142 - 0.007 * sin(e.x * 75.0), abs(e.x) - 0.14); h = un(h, Hit(fer * 0.8, 5)); return un(h, Hit(sdCapsule(q, vec3(-1.95, 0, 0), vec3(-1.75, 0, 0), 0.128), 6));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.87, 0.86, 0.83); m.rough = 0.9; } else if (id == 2) { m.color = vec3(0.42, 0.018, 0.014); m.coat = 0.95; m.rough = 0.1; } else if (id == 3) { m.color = mix(vec3(0.66, 0.43, 0.22), vec3(0.78, 0.57, 0.34), noise(p * vec3(8, 60, 60))); m.rough = 0.7; } else if (id == 4) { m.color = vec3(0.35, 0.012, 0.01); m.rough = 0.4; } else if (id == 5) { m.metal = 1.0; m.color = vec3(0.83, 0.79, 0.7); m.rough = 0.2; } else { m.color = vec3(0.7, 0.3, 0.3); m.rough = 0.8; } return m; }`,
  },
  'home-services': {
    light: [0.593, 0.616, 0.639], dark: [0.1, 0.4, 1.0],
    glsl: `${camera([2.0, 2.4, 7.8], [0.15, 1.5, 0], 2.0)}
Hit scene(vec3 p) {
  float base = smin(sdCyl(p - vec3(-0.55, 0.06, 0), 0.06, 0.42, 0.03), sdCyl(p - vec3(-0.55, 0.75, 0), 0.75, 0.2, 0.02), 0.14);
  vec3 q = p - vec3(0.15, 1.5, 0); float arc = q.y > 0.0 ? length(vec2(length(q.xy) - 0.7, q.z)) - 0.165 : 1e3;
  float up = sdCapsule(p, vec3(-0.55, 1.2, 0), vec3(-0.55, 1.5, 0), 0.165);
  float dn = max(length(p.xz - vec2(0.85, 0)) - 0.165, max(p.y - 1.5, 1.2 - p.y)); float lip = sdCyl(p - vec3(0.85, 1.2, 0), 0.07, 0.19, 0.02); float hole = sdCyl(p - vec3(0.85, 1.12, 0), 0.12, 0.13, 0.01);
  float d = min(smin(smin(base, up, 0.05), arc, 0.02), min(dn, lip)); d = max(d, -hole);
  float hub = sdCapsule(p, vec3(-0.55, 0.92, 0), vec3(-0.55, 0.92, 0.42), 0.14); float lever = sdCapsule(p, vec3(-0.55, 0.92, 0.42), vec3(-0.28, 1.42, 0.5), 0.065); d = smin(d, smin(hub, lever, 0.08), 0.03);
  vec3 w = p - vec3(0.85, 0.66, 0); float drop = smin(length(w) - 0.115, sdCapsule(w, vec3(0), vec3(0, 0.22, 0), 0.02), 0.16);
  float a = atan(p.x - 0.85, p.z); float pool = sdEll(p - vec3(0.85, 0.0, 0.1), vec3(0.66 + 0.08 * sin(a * 3.0), 0.045, 0.55 + 0.07 * cos(a * 2.0))) * 0.6;
  return un(Hit(d, 1), un(Hit(drop, 2), Hit(pool, 2)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.metal = 1.0; m.color = vec3(0.9, 0.91, 0.92); m.rough = 0.05; } else { m.glass = 1.33; m.color = vec3(1.0); m.absorb = vec3(0.3, 0.07, 0.03); } return m; }`,
  },
  'skincare-product': {
    light: [0.582, 0.631, 0.654], dark: [0.1, 0.65, 0.85],
    glsl: `${camera([0.8, 2.2, 8.8], [0, 1.72, 0], 2.05)}
float shell(vec3 p) { return smin(sdCyl(p - vec3(0, 0.9, 0), 0.88, 0.68, 0.17), sdCyl(p - vec3(0, 1.84, 0), 0.16, 0.25, 0.02), 0.18); }
Hit scene(vec3 p) {
  float inner = smin(sdCyl(p - vec3(0, 0.95, 0), 0.8, 0.635, 0.15), sdCyl(p - vec3(0, 1.9, 0), 0.3, 0.2, 0.02), 0.14);
  Hit h = Hit(max(shell(p), -inner) * 0.9, 1); h = un(h, Hit(max(inner + 0.006, p.y - 1.34), 4));
  h = un(h, Hit(max(sdCapsule(p, vec3(0, 0.36, 0), vec3(0, 2.0, 0), 0.055), 1.34 - p.y), 5));
  float a = atan(p.x, p.z); float cap = sdCyl(p - vec3(0, 2.16, 0), 0.19, 0.31, 0.03) + 0.006 * sin(a * 54.0) * smoothstep(0.25, 0.31, length(p.xz)); h = un(h, Hit(cap * 0.9, 2));
  return un(h, Hit(smin(sdCyl(p - vec3(0, 2.56, 0), 0.25, 0.175, 0.12), sdCyl(p - vec3(0, 2.36, 0), 0.03, 0.22, 0.02), 0.08), 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE;
  if (id == 1) { m.glass = 1.45; m.rough = 0.0; m.color = vec3(0.997); m.absorb = vec3(0.05, 0.02, 0.02); } else if (id == 4) { m.glass = 1.38; m.rough = 0.0; m.color = vec3(1.0); m.absorb = vec3(1.1, 0.24, 0.16); }
  else if (id == 2) { m.metal = 1.0; m.color = vec3(0.86, 0.86, 0.85); m.rough = 0.16; } else if (id == 5) { m.color = vec3(0.85); m.coat = 0.8; m.rough = 0.1; } else { m.color = vec3(0.02); m.rough = 0.45; m.coat = 0.3; } return m; }`,
  },
  'audio-product': {
    light: [0.601, 0.616, 0.590], dark: [0.35, 0.9, 0.5],
    glsl: `${camera([2.0, 2.0, 7.2], [0, 1.5, 0], 2.05)}
Hit scene(vec3 p) {
  p.xz = rot(-0.36) * p.xz; float body = sdBox(p - vec3(0, 1.1, 0), vec3(0.82, 1.08, 0.6), 0.42);
  vec2 g = p.xy * 17.0; g.x += mod(floor(g.y), 2.0) * 0.5; float dots = length(fract(g) - 0.5) / 17.0;
  float front = smoothstep(0.32, 0.5, p.z) * smoothstep(0.84, 0.66, abs(p.x)) * smoothstep(1.06, 0.86, abs(p.y - 1.0)); body += 0.02 * smoothstep(0.019, 0.011, dots) * front;
  float seam = abs(p.y - 1.95) - 0.005; body = max(body, -max(seam, -(body + 0.016)));
  return un(Hit(body * 0.8, 1), Hit(sdCyl(p - vec3(0, 2.2, 0), 0.055, 0.3, 0.025), 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = uDark == 1 ? vec3(0.035, 0.055, 0.04) : vec3(0.05, 0.095, 0.06); m.rough = 0.42; m.coat = 0.28; } else { m.metal = 1.0; m.color = vec3(0.85, 0.82, 0.76); m.rough = 0.2; } return m; }`,
  },
  // Two payment cards: brushed green metal, and frosted glass.
  'saas-invoicing': {
    light: [0.601, 0.624, 0.601], dark: [0.15, 0.9, 0.5],
    glsl: `${camera([0.9, 2.5, 7.9], [0.1, 1.35, 0], 2.0)}
vec3 one(vec3 p) { p -= vec3(-0.18, 0.98, -0.2); p.xz = rot(0.42) * p.xz; p.yz = rot(-0.2) * p.yz; p.xy = rot(0.1) * p.xy; return p; }
vec3 two(vec3 p) { p -= vec3(0.5, 0.9, 0.62); p.xz = rot(-0.34) * p.xz; p.yz = rot(-0.16) * p.yz; p.xy = rot(-0.07) * p.xy; return p; }
float card(vec3 q) { vec2 d = abs(q.xy) - vec2(1.28, 0.81) + 0.13; float f = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.13; vec2 w = vec2(f, abs(q.z) - 0.026) + 0.008; return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - 0.008; }
Hit scene(vec3 p) {
  vec3 a = one(p), b = two(p); float chip = sdBox(a - vec3(-0.82, 0.08, 0.026), vec3(0.17, 0.13, 0.008), 0.03);
  return un(un(Hit(card(a), 1), Hit(chip, 3)), Hit(card(b), 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE;
  if (id == 1) { vec3 a = one(p); m.metal = 1.0; m.color = vec3(0.05, 0.2, 0.125); m.rough = 0.24 + 0.1 * noise(vec3(a.x * 2.0, a.y * 240.0, 1.0)); }
  else if (id == 2) { m.glass = 1.45; m.color = vec3(0.97); m.absorb = vec3(0.7, 0.15, 0.4); m.rough = 0.34; } else { m.metal = 1.0; m.color = vec3(0.9, 0.78, 0.5); m.rough = 0.25; } return m; }`,
  },
};
