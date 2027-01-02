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
  // A white plaster model of a house, with a pitched roof and a chimney.
  'real-estate-agent': {
    light: [0.620, 0.612, 0.590], dark: [1.0, 0.6, 0.3],
    glsl: `${camera([3.6, 2.9, 7.9], [0, 1.35, 0], 1.85)}
float gable(vec3 p, float w, float h, float l) { vec2 q = vec2(abs(p.x), p.y); float s = h / w; return max(max((q.y + q.x * s - h) / sqrt(1.0 + s * s), -q.y), abs(p.z) - l); }
Hit scene(vec3 p) {
  float walls = sdBox(p - vec3(0, 0.62, 0), vec3(1.0, 0.62, 1.25), 0.02); walls = min(walls, gable(p - vec3(0, 1.22, 0), 1.0, 0.85, 1.25));
  for (int i = 0; i < 3; i++) { float z = -0.75 + float(i) * 0.75; walls = max(walls, -sdBox(p - vec3(1.0, 0.72, z), vec3(0.14, 0.27, 0.17), 0.01)); }
  walls = max(walls, -sdBox(p - vec3(-0.35, 0.45, 1.25), vec3(0.2, 0.46, 0.14), 0.01)); walls = max(walls, -sdBox(p - vec3(0.42, 0.72, 1.25), vec3(0.26, 0.24, 0.14), 0.01)); walls = max(walls, -sdBox(p - vec3(0, 1.5, 1.25), vec3(0.15, 0.15, 0.14), 0.01));
  vec3 r = p - vec3(0, 1.25, 0); float roof = max(gable(r, 1.2, 1.02, 1.36), -gable(r + vec3(0, 0.1, 0), 1.2, 1.02, 2.0)); roof = max(roof, -(p.y - 1.04));
  float chim = sdBox(p - vec3(0.5, 1.95, -0.5), vec3(0.14, 0.42, 0.14), 0.015);
  float door = sdBox(p - vec3(-0.35, 0.44, 1.14), vec3(0.19, 0.44, 0.02), 0.005);
  return un(un(Hit(min(walls, chim) * 0.85, 1), Hit(roof * 0.8, 2)), un(Hit(door, 3), Hit(sdBox(p - vec3(0, 0.02, 0), vec3(1.75, 0.03, 1.9), 0.02), 4)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.rough = 0.85; if (id == 1) m.color = vec3(0.86, 0.85, 0.82); else if (id == 2) { m.color = vec3(0.47, 0.13, 0.07); m.rough = 0.7; } else if (id == 3) { m.color = vec3(0.05, 0.12, 0.1); m.coat = 0.5; } else m.color = vec3(0.66, 0.5, 0.33) * (0.85 + 0.3 * noise(p * vec3(2, 40, 30))); return m; }`,
  },
  // Three folded sweaters in a stack.
  'dtc-apparel-store': {
    light: [0.612, 0.605, 0.597], dark: [0.9, 0.7, 0.45],
    glsl: `${camera([1.6, 2.9, 7.6], [0, 1.1, 0], 2.05, 0.03)}
float fold(vec3 p, float s) { p.xz = rot(s) * p.xz; float sag = 0.05 * sin(p.x * 1.6 + s * 20.0) + 0.03 * cos(p.z * 2.3); p.y -= sag; float d = sdBox(p, vec3(1.25, 0.25, 0.95), 0.22); float gap = max(abs(p.y + 0.01 - 0.02 * sin(p.x * 3.0)) - 0.012, 0.72 - p.z); d = smax(d, -gap, 0.05); d += 0.011 * sin(p.x * 46.0) * smoothstep(0.35, 0.12, abs(p.y)); return d + 0.02 * (fbm(p * 5.0) - 0.5); }
Hit scene(vec3 p) { return un(un(Hit(fold(p - vec3(0, 0.28, 0), 0.05) * 0.65, 1), Hit(fold(p - vec3(0.04, 0.81, 0.02), -0.09) * 0.65, 2)), Hit(fold(p - vec3(-0.03, 1.34, 0), 0.12) * 0.65, 3)); }
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.rough = 1.0; float g = 0.82 + 0.36 * noise(p * 70.0); m.color = (id == 1 ? vec3(0.045, 0.075, 0.13) : id == 2 ? vec3(0.62, 0.55, 0.43) : vec3(0.36, 0.09, 0.045)) * g; return m; }`,
  },
  // A brass desk bell.
  'boutique-hotel': {
    light: [0.624, 0.605, 0.574], dark: [1.0, 0.6, 0.25],
    glsl: `${camera([0.9, 2.3, 7.4], [0, 1.15, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 0.42, 0); float dome = max(abs(sdEll(q, vec3(1.18, 0.98, 1.18))) - 0.025, -q.y + 0.02); float lip = sdTorus(q - vec3(0, 0.03, 0), vec2(1.17, 0.045));
  float base = sdCyl(p - vec3(0, 0.14, 0), 0.14, 1.32, 0.06); float post = sdCyl(p - vec3(0, 1.45, 0), 0.1, 0.1, 0.03); float knob = sdEll(p - vec3(0, 1.66, 0), vec3(0.2, 0.13, 0.2));
  return un(Hit(min(smin(dome, lip, 0.05), smin(post, knob, 0.05)) * 0.8, 1), Hit(base, 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.metal = 1.0; m.color = vec3(0.9, 0.66, 0.3); m.rough = 0.14; } else { m.color = vec3(0.03, 0.016, 0.01) + 0.05 * vec3(1.0, 0.45, 0.2) * noise(vec3(p.x * 3.0, p.y * 30.0, p.z * 24.0)); m.coat = 0.8; m.rough = 0.12; } return m; }`,
  },
  // Three thick books, with one ribbon.
  'law-firm': {
    light: [0.605, 0.609, 0.612], dark: [0.6, 0.55, 0.45],
    glsl: `${camera([2.0, 2.7, 7.6], [0, 1.15, 0], 2.05, 0.03)}
vec2 book(vec3 p, vec3 b, float a) { p.xz = rot(a) * p.xz; float cover = min(sdBox(p - vec3(0, b.y, 0), vec3(b.x, 0.035, b.z), 0.012), sdBox(p + vec3(0, b.y, 0), vec3(b.x, 0.035, b.z), 0.012)); vec2 s = vec2(p.x, p.z - b.z); float spine = sdBox(p - vec3(0, 0, b.z - 0.03), vec3(b.x, b.y + 0.03, 0.05), 0.04); spine = min(spine, max(sdBox(p - vec3(0, 0, b.z), vec3(b.x, b.y + 0.03, 0.055), 0.03), 0.03 - min(abs(abs(p.x) - 0.45), abs(abs(p.x) - 0.95)) + 0.0)); float pages = sdBox(p - vec3(0, 0, -0.06), vec3(b.x - 0.07, b.y, b.z - 0.08), 0.01); return vec2(min(cover, spine), pages); }
Hit scene(vec3 p) {
  vec2 a = book(p - vec3(0, 0.33, 0), vec3(1.4, 0.28, 0.95), 0.1), b = book(p - vec3(0.05, 0.93, 0), vec3(1.3, 0.24, 0.9), -0.12), c = book(p - vec3(-0.04, 1.44, 0), vec3(1.2, 0.2, 0.84), 0.2);
  Hit h = un(un(Hit(a.x * 0.85, 1), Hit(b.x * 0.85, 2)), Hit(c.x * 0.85, 3)); h = un(h, Hit(min(a.y, min(b.y, c.y)) * 0.85, 4));
  return h;
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; float g = 0.8 + 0.4 * noise(p * 60.0); m.rough = 0.45; m.coat = 0.35; if (id == 4) { m.color = vec3(0.8, 0.73, 0.6) * (0.75 + 0.3 * noise(vec3(1.0, p.y * 130.0, 1.0))); m.coat = 0.0; m.rough = 0.9; } else m.color = (id == 1 ? vec3(0.022, 0.045, 0.085) : id == 2 ? vec3(0.21, 0.022, 0.025) : vec3(0.3, 0.17, 0.075)) * g; return m; }`,
  },
  'nail-salon-spa': {
    light: [0.639, 0.601, 0.605], dark: [1.0, 0.35, 0.5],
    glsl: `${camera([1.3, 2.2, 7.6], [0, 1.45, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p; q.xz = rot(0.5) * q.xz; float outer = smin(sdBox(q - vec3(0, 0.6, 0), vec3(0.68, 0.6, 0.68), 0.16), sdCyl(p - vec3(0, 1.24, 0), 0.1, 0.27, 0.02), 0.14); float inner = sdBox(q - vec3(0, 0.62, 0), vec3(0.57, 0.5, 0.57), 0.13);
  float cap = sdCyl(p - vec3(0, 2.05, 0), 0.78, 0.3, 0.05) ; cap = smin(cap, sdCyl(p - vec3(0, 1.34, 0), 0.05, 0.33, 0.02), 0.03);
  return un(un(Hit(max(outer, -inner) * 0.85, 1), Hit(inner + 0.006, 2)), Hit(cap, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.glass = 1.45; m.rough = 0.0; m.color = vec3(0.995); m.absorb = vec3(0.04, 0.03, 0.03); } else if (id == 2) { m.color = vec3(0.62, 0.035, 0.07); m.coat = 1.0; m.rough = 0.06; } else { m.color = vec3(0.018); m.coat = 0.7; m.rough = 0.12; } return m; }`,
  },
  // A microphone with a round mesh head.
  'ai-startup': {
    light: [0.597, 0.616, 0.643], dark: [0.35, 0.45, 1.0],
    glsl: `${camera([1.1, 2.2, 7.8], [0, 1.5, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 0.95, 0); q.xy = rot(0.2) * q.xy; vec3 s = q - vec3(0, 1.1, 0); float ball = length(s) - 0.62;
  vec2 g = vec2(atan(s.x, s.z) * 11.0, asin(clamp(s.y / max(length(s), 0.01), -1.0, 1.0)) * 11.0); vec2 f = abs(fract(g) - 0.5); float mesh = ball + 0.03 * smoothstep(0.42, 0.3, max(f.x, f.y)) * smoothstep(1.35, 1.0, abs(g.y / 11.0));
  float band = sdCyl(s, 0.07, 0.65, 0.03); float neck = sdCyl(s + vec3(0, 0.66, 0), 0.12, 0.34, 0.05); float body = max(length(q.xz) - mix(0.24, 0.33, smoothstep(-0.9, 0.45, q.y)), abs(q.y + 0.25) - 0.72);
  float stand = smin(sdCyl(p - vec3(0, 0.07, 0), 0.07, 0.95, 0.04), sdCapsule(p, vec3(0.28, 0.1, 0), vec3(0.24, 0.55, 0), 0.07), 0.1); float hold = max(sdCyl(q + vec3(0, 0.3, 0), 0.1, 0.36, 0.03), -99.0);
  return un(un(Hit(mesh * 0.7, 1), Hit(min(band, neck), 2)), un(Hit(body * 0.85, 3), Hit(min(stand, hold), 4)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.metal = 1.0; m.color = vec3(0.68, 0.69, 0.71); m.rough = 0.28; } else if (id == 2) { m.metal = 1.0; m.color = vec3(0.9); m.rough = 0.1; } else if (id == 3) { m.color = vec3(0.05, 0.075, 0.4); m.coat = 0.7; m.rough = 0.15; } else { m.color = vec3(0.022); m.rough = 0.4; m.coat = 0.4; } return m; }`,
  },
  // A stethoscope that lies on the table.
  'primary-care-clinic': {
    light: [0.597, 0.624, 0.624], dark: [0.3, 0.8, 0.85],
    glsl: `${camera([0.6, 5.0, 6.2], [0, 0.55, -0.1], 2.0, 0.03)}
float arc(vec3 p, vec2 c, float R, float a0, float a1, float r) { vec2 q = p.xz - c; float a = atan(q.y, q.x); float m = 0.5 * (a0 + a1), h = 0.5 * (a1 - a0); float d = a - m; d = d - 6.28318 * floor(d / 6.28318 + 0.5); d = clamp(d, -h, h); vec2 e = c + R * vec2(cos(m + d), sin(m + d)); return length(p - vec3(e.x, r, e.y)) - r; }
Hit scene(vec3 p) {
  vec3 c = p - vec3(0.85, 0, 0.95); float head = min(sdCyl(c - vec3(0, 0.13, 0), 0.13, 0.46, 0.05), sdCyl(c - vec3(0, 0.3, 0), 0.08, 0.28, 0.04)); float dia = sdCyl(c - vec3(0, 0.385, 0), 0.01, 0.2, 0.005);
  float t = arc(p, vec2(0.0, 0.95), 0.85 - 0.3, 0.0, 3.14159, 0.095); t = min(t, arc(p, vec2(-0.2, 0.4), 0.75, 2.4, 4.3, 0.095)); t = min(t, sdCapsule(p, vec3(-0.55, 0.095, 0.95), vec3(-0.755, 0.095, 0.905), 0.095)); t = min(t, sdCapsule(p, vec3(-0.5, 0.095, -0.29), vec3(-0.05, 0.095, -0.55), 0.095));
  t = min(t, arc(p, vec2(0.55, -0.55), 0.6, 2.3, 3.14159, 0.085)); t = min(t, arc(p, vec2(-0.65, -0.55), 0.6, 0.0, 0.84, 0.085));
  float s = min(arc(p, vec2(-0.55, -1.15), 0.68, 4.3, 7.0, 0.05), arc(p, vec2(0.65, -1.15), 0.68, 2.45, 5.1, 0.05)); s = 1e3;
  float l = sdCapsule(p, vec3(-0.25, 0.09, -0.95), vec3(-0.75, 0.09, -1.75), 0.055), r = sdCapsule(p, vec3(0.15, 0.09, -0.97), vec3(0.6, 0.09, -1.8), 0.055); s = min(l, r); t = min(t, min(sdCapsule(p, vec3(-0.05, 0.09, -0.55), vec3(-0.25, 0.09, -0.95), 0.085), sdCapsule(p, vec3(-0.05, 0.09, -0.55), vec3(0.15, 0.09, -0.97), 0.085)));
  float tips = min(sdEll(p - vec3(-0.78, 0.1, -1.8), vec3(0.1, 0.09, 0.12)), sdEll(p - vec3(0.63, 0.1, -1.85), vec3(0.1, 0.09, 0.12)));
  t = min(t, sdCapsule(p, vec3(0.55, 0.095, 0.95), vec3(0.6, 0.13, 0.95), 0.08));
  return un(un(Hit(head, 1), Hit(s, 1)), un(Hit(t, 2), un(Hit(tips, 2), Hit(dia, 3))));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.metal = 1.0; m.color = vec3(0.86, 0.87, 0.88); m.rough = 0.12; } else if (id == 2) { m.color = vec3(0.02, 0.15, 0.16); m.coat = 0.5; m.rough = 0.25; } else { m.color = vec3(0.8); m.coat = 0.5; } return m; }`,
  },
  'photographer-portfolio': {
    light: [0.605, 0.605, 0.605], dark: [0.55, 0.6, 0.7],
    glsl: `${camera([1.9, 2.2, 7.4], [0, 1.05, 0], 2.05)}
Hit scene(vec3 p) {
  p.xz = rot(-0.12) * p.xz; float body = sdBox(p - vec3(0, 0.82, 0), vec3(1.35, 0.8, 0.42), 0.16); float top = smin(sdBox(p - vec3(0, 1.68, 0), vec3(1.33, 0.12, 0.38), 0.08), sdBox(p - vec3(0, 1.82, 0), vec3(0.42, 0.2, 0.34), 0.1), 0.1);
  float dial = min(sdCyl(p - vec3(0.95, 1.86, 0), 0.09, 0.22, 0.02) + 0.006 * sin(atan(p.x - 0.95, p.z) * 30.0), sdCyl(p - vec3(-0.9, 1.86, 0), 0.08, 0.2, 0.02)); float btn = sdCyl(p - vec3(0.6, 1.86, 0.05), 0.08, 0.08, 0.02);
  vec3 q = (p - vec3(0, 0.84, 0)).xzy; float r = length(q.xz); float lens = max(sdCyl(q - vec3(0, 0.75, 0), 0.4, 0.66, 0.04) + 0.012 * step(0.0, sin(atan(q.x, q.z) * 46.0)) * smoothstep(0.1, 0.06, abs(q.y - 0.7)), -sdCyl(q - vec3(0, 1.15, 0), 0.22, 0.52, 0.02)); float glass = sdEll(q - vec3(0, 0.86, 0), vec3(0.54, 0.16, 0.54)); float ring = sdCyl(q - vec3(0, 0.47, 0), 0.05, 0.7, 0.02);
  float win = sdBox(p - vec3(0, 1.84, 0.33), vec3(0.24, 0.1, 0.03), 0.02);
  return un(un(un(Hit(body, 1), Hit(min(top, min(dial, min(btn, ring))) * 0.9, 2)), Hit(lens * 0.85, 3)), un(Hit(glass, 4), Hit(win, 4)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.025) + 0.02 * noise(p * 80.0); m.rough = 0.6; m.coat = 0.2; } else if (id == 2) { m.metal = 1.0; m.color = vec3(0.8, 0.8, 0.79); m.rough = 0.24; } else if (id == 3) { m.color = vec3(0.018); m.coat = 0.6; m.rough = 0.15; } else { m.color = vec3(0.012, 0.014, 0.035); m.coat = 1.0; m.rough = 0.02; } return m; }`,
  },
  // A barber pole in a glass tube.
  'barbershop': {
    light: [0.605, 0.609, 0.612], dark: [0.9, 0.3, 0.25],
    glsl: `${camera([0.8, 2.2, 8.4], [0, 1.6, 0], 2.05)}
Hit scene(vec3 p) {
  float core = sdCyl(p - vec3(0, 1.5, 0), 0.92, 0.34, 0.01); float tube = max(sdCyl(p - vec3(0, 1.5, 0), 0.9, 0.44, 0.01), -sdCyl(p - vec3(0, 1.5, 0), 1.2, 0.41, 0.01));
  float caps = min(min(sdCyl(p - vec3(0, 0.5, 0), 0.13, 0.52, 0.05), sdCyl(p - vec3(0, 0.2, 0), 0.2, 0.4, 0.06)), min(sdCyl(p - vec3(0, 2.5, 0), 0.13, 0.52, 0.05), smax(sdEll(p - vec3(0, 2.6, 0), vec3(0.44, 0.42, 0.44)), 2.6 - p.y, 0.03))); caps = min(caps, sdCyl(p - vec3(0, 0.05, 0), 0.05, 0.62, 0.03)); caps = min(caps, length(p - vec3(0, 3.07, 0)) - 0.1);
  return un(un(Hit(core, 1), Hit(tube * 0.9, 2)), Hit(caps, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { float s = fract(atan(p.x, p.z) / 6.28318 + p.y * 0.95); m.color = s < 0.22 ? vec3(0.55, 0.02, 0.025) : s < 0.5 ? vec3(0.85) : s < 0.72 ? vec3(0.02, 0.07, 0.3) : vec3(0.85); m.rough = 0.4; } else if (id == 2) { m.glass = 1.45; m.rough = 0.0; m.color = vec3(0.995); } else { m.metal = 1.0; m.color = vec3(0.88); m.rough = 0.1; } return m; }`,
  },
  // A yellow sponge and a few soap bubbles.
  'home-cleaning-service': {
    light: [0.590, 0.628, 0.639], dark: [0.9, 0.8, 0.25],
    glsl: `${camera([1.7, 2.6, 7.2], [0, 1.0, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 0.52, 0); q.xz = rot(0.3) * q.xz; float s = sdBox(q, vec3(1.35, 0.5, 0.82), 0.14); float split = q.y - 0.24;
  float pores = 0.0; if (s < 0.15) { pores = smoothstep(0.62, 0.8, noise(q * 11.0)) * 0.09 + smoothstep(0.6, 0.78, noise(q * 24.0 + 3.0)) * 0.035; }
  float pad = s + 0.02 * noise(q * 60.0); Hit h = Hit((split > 0.0 ? pad : s + pores) * 0.55, split > 0.0 ? 2 : 1);
  float b = length(p - vec3(-0.75, 1.5, 0.3)) - 0.42; b = min(b, length(p - vec3(-0.12, 1.36, 0.45)) - 0.25); b = min(b, length(p - vec3(0.55, 1.95, 0.1)) - 0.2); b = min(b, length(p - vec3(1.35, 0.3, 1.05)) - 0.3); b = min(b, length(p - vec3(1.0, 0.16, 1.45)) - 0.16); b = min(b, length(p - vec3(-1.15, 0.2, 1.1)) - 0.2);
  return un(h, Hit(abs(b + 0.008) - 0.006, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.88, 0.6, 0.07); m.rough = 0.95; } else if (id == 2) { m.color = vec3(0.05, 0.26, 0.15) * (0.6 + 0.8 * noise(p * 50.0)); m.rough = 1.0; } else { m.glass = 1.2; m.rough = 0.0; m.color = vec3(0.985, 0.99, 1.0); } return m; }`,
  },
  // A white cake with three tiers.
  'wedding-event-venue': {
    light: [0.624, 0.616, 0.605], dark: [1.0, 0.75, 0.6],
    glsl: `${camera([0.9, 2.5, 8.2], [0, 1.6, 0], 2.05)}
float tier(vec3 p, float y, float h, float r, out float pearl) { vec3 q = p - vec3(0, y, 0); float d = sdCyl(q, h, r, 0.05) + 0.008 * (fbm(p * 6.0) - 0.5); float n = floor(6.28318 * r / 0.115); float a = atan(q.x, q.z); float s = 6.28318 / n; a = (fract(a / s) - 0.5) * s; float R = length(q.xz); pearl = length(vec3(R * sin(a), q.y + h - 0.045, R * cos(a) - r - 0.02)) - 0.05; return d; }
Hit scene(vec3 p) {
  float a, b, c; float d = min(tier(p, 0.62, 0.38, 1.1, a), min(tier(p, 1.33, 0.34, 0.78, b), tier(p, 1.97, 0.3, 0.48, c)));
  float plate = min(sdCyl(p - vec3(0, 0.2, 0), 0.03, 1.42, 0.02), sdCyl(p - vec3(0, 0.09, 0), 0.09, 0.6, 0.03));
  float fl = 1e3; for (int i = 0; i < 3; i++) { vec3 o = i == 0 ? vec3(0.12, 2.36, 0.12) : i == 1 ? vec3(0.62, 1.74, 0.42) : vec3(-0.78, 1.06, 0.72); vec3 q = p - o; float A = atan(q.x, q.z); float R = length(q); fl = min(fl, max(R - 0.2 - 0.03 * sin(A * 5.0 + q.y * 14.0), -0.06 - q.y) + 0.05 * abs(sin(R * 26.0 + A * 1.5))); }
  return un(un(Hit(min(d, min(a, min(b, c))) * 0.8, 1), Hit(plate, 2)), Hit(fl * 0.45, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.88, 0.86, 0.82); m.rough = 0.6; m.coat = 0.12; } else if (id == 2) { m.metal = 1.0; m.color = vec3(0.9, 0.72, 0.42); m.rough = 0.18; } else { m.color = vec3(0.78, 0.33, 0.27); m.rough = 0.8; } return m; }`,
  },
  // A rolled mat and two cork blocks.
  'yoga-pilates-studio': {
    light: [0.620, 0.609, 0.590], dark: [0.9, 0.55, 0.4],
    glsl: `${camera([2.6, 2.6, 7.2], [0, 0.95, 0], 2.05, 0.03)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(-0.1, 0.56, 0.45); q.xz = rot(0.35) * q.xz; float r = length(q.yz), a = atan(q.y, q.z); float turn = r - 0.095 * a / 6.28318; float ring = abs(fract(turn / 0.095) - 0.5) * 0.095; float roll = max(r - 0.56 - 0.006 * sin(a * 2.0), abs(q.x) - 1.3); roll = max(roll, (0.008 - ring) * smoothstep(1.12, 1.3, abs(q.x)) - 0.02 * smoothstep(1.3, 1.12, abs(q.x)) * 4.0);
  float strap = max(r - 0.585, abs(abs(q.x) - 0.62) - 0.06);
  vec3 b = p - vec3(0.25, 0.3, -0.85); b.xz = rot(-0.15) * b.xz; float block = sdBox(b, vec3(0.95, 0.3, 0.5), 0.06); vec3 c = p - vec3(0.35, 0.9, -0.88); c.xz = rot(0.12) * c.xz; block = min(block, sdBox(c, vec3(0.95, 0.3, 0.5), 0.06));
  return un(un(Hit(roll * 0.7, 1), Hit(strap, 2)), Hit(block, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.rough = 0.95; if (id == 1) m.color = vec3(0.19, 0.27, 0.19) * (0.85 + 0.3 * noise(p * 70.0)); else if (id == 2) m.color = vec3(0.75, 0.68, 0.56); else m.color = mix(vec3(0.5, 0.28, 0.13), vec3(0.24, 0.11, 0.05), smoothstep(0.5, 0.75, noise(p * 26.0))); return m; }`,
  },
  // A leather collar with a round steel tag.
  'veterinary-clinic': {
    light: [0.605, 0.624, 0.609], dark: [0.95, 0.55, 0.2],
    glsl: `${camera([0.7, 3.2, 7.4], [0, 0.85, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 0.75, -0.2); q.yz = rot(0.22) * q.yz; float r = length(q.xz * vec2(1.0, 1.15)); vec2 w = abs(vec2(r - 1.32, q.y)) - vec2(0.05, 0.25) + 0.03; float band = (min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - 0.03) * 0.85; float a = atan(q.x, q.z); float st = length(vec2((fract(a * 16.0) - 0.5) / 16.0 * 1.32, abs(q.y) - 0.19)) ; band += 0.008 * smoothstep(0.025, 0.012, st) ;
  vec3 b = q - vec3(-0.75, 0, 0.98); b.xz = rot(-0.7) * b.xz; float buckle = max(sdBox(b, vec3(0.24, 0.34, 0.06), 0.05), -sdBox(b, vec3(0.16, 0.25, 0.3), 0.03));
  vec3 t = p - vec3(0.08, 0.37, 1.2); t.yz = rot(-0.12) * t.yz; float ring = sdTorus((t - vec3(0, 0.38, -0.02)).yxz, vec2(0.13, 0.022)); vec3 k = t.xzy; float tag = max(sdCyl(k, 0.03, 0.34, 0.02), 0.045 - length(t.xy - vec2(0, 0.26))); 
  return un(un(Hit(band, 1), Hit(min(buckle, ring) * 0.9, 2)), Hit(tag, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.42, 0.13, 0.035) * (0.8 + 0.35 * fbm(p * 20.0)); m.rough = 0.4; m.coat = 0.4; } else if (id == 2) { m.metal = 1.0; m.color = vec3(0.88, 0.7, 0.4); m.rough = 0.16; } else { m.metal = 1.0; m.color = vec3(0.86, 0.87, 0.88); m.rough = 0.2; } return m; }`,
  },
  // A wooden abacus.
  'online-course-platform': {
    light: [0.612, 0.605, 0.628], dark: [0.95, 0.65, 0.3],
    glsl: `${camera([1.5, 2.3, 7.6], [0, 1.25, 0], 2.05)}
Hit scene(vec3 p) {
  p.xz = rot(-0.15) * p.xz; float frame = max(sdBox(p - vec3(0, 1.2, 0), vec3(1.4, 1.14, 0.13), 0.07), -sdBox(p - vec3(0, 1.26, 0), vec3(1.2, 0.92, 0.5), 0.03)); frame = min(frame, sdBox(p - vec3(0, 0.07, 0), vec3(1.5, 0.07, 0.42), 0.04));
  float rod = 1e3, bead = 1e3; int id = 3; for (int r = 0; r < 5; r++) { float y = 0.55 + float(r) * 0.36; rod = min(rod, length(p.yz - vec2(y, 0)) - 0.022); int split = r == 0 ? 2 : r == 1 ? 5 : r == 2 ? 3 : r == 3 ? 1 : 4; for (int i = 0; i < 7; i++) { float x = i < split ? -1.08 + float(i) * 0.215 : 1.08 - float(6 - i) * 0.215; float d = sdEll(p - vec3(x, y, 0), vec3(0.103, 0.16, 0.16)); if (d < bead) { bead = d; id = 3 + int(mod(float(r), 3.0)); } } }
  rod = max(rod, abs(p.x) - 1.25); return un(un(Hit(frame, 1), Hit(rod, 2)), Hit(bead * 0.9, id));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = mix(vec3(0.62, 0.4, 0.2), vec3(0.74, 0.53, 0.3), noise(p * vec3(5, 5, 40))); m.rough = 0.5; m.coat = 0.25; } else if (id == 2) { m.metal = 1.0; m.color = vec3(0.8); m.rough = 0.2; } else { m.color = id == 3 ? vec3(0.66, 0.09, 0.03) : id == 4 ? vec3(0.03, 0.1, 0.36) : vec3(0.85, 0.52, 0.06); m.coat = 0.9; m.rough = 0.1; } return m; }`,
  },
  // Three stacks of plain coins.
  'fintech-app': {
    light: [0.601, 0.616, 0.631], dark: [0.95, 0.65, 0.25],
    glsl: `${camera([1.5, 2.9, 7.6], [0, 0.95, 0], 2.05)}
float stack(vec3 p, int n, float s) { float d = 1e3; for (int i = 0; i < 12; i++) { if (i >= n) break; vec3 q = p - vec3(0.035 * sin(float(i) * 4.1 + s), 0.075 + float(i) * 0.15, 0.035 * cos(float(i) * 5.7 + s)); float a = atan(q.x, q.z); float e = sdCyl(q, 0.07, 0.52, 0.018) + 0.006 * sin(a * 60.0) * smoothstep(0.48, 0.52, length(q.xz)); e = max(e, -sdCyl(q - vec3(0, 0.075, 0), 0.016, 0.42, 0.005)); d = min(d, e); } return d; }
Hit scene(vec3 p) { float d = min(stack(p - vec3(-1.15, 0, 0.2), 4, 1.0), min(stack(p - vec3(0.0, 0, 0), 8, 2.0), stack(p - vec3(1.15, 0, -0.15), 12, 3.0))); vec3 c = p - vec3(-0.4, 0.5, 0.98); c.yz = rot(-0.25) * c.yz; c.xy = rot(0.3) * c.xy; vec3 k = c.xzy; float e = max(sdCyl(k, 0.07, 0.5, 0.018), -sdCyl(k - vec3(0, 0.075, 0), 0.016, 0.4, 0.005)); return un(Hit(d * 0.9, 1), Hit(e, 2)); }
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.metal = 1.0; m.rough = 0.2; m.color = id == 1 ? vec3(0.93, 0.68, 0.3) : vec3(0.87, 0.88, 0.89); return m; }`,
  },
  // An armchair in green wool.
  'furniture-home-store': {
    light: [0.620, 0.612, 0.597], dark: [0.6, 0.85, 0.5],
    glsl: `${camera([2.5, 2.3, 7.4], [0, 1.1, 0], 2.05)}
Hit scene(vec3 p) {
  p.xz = rot(-0.15) * p.xz; float n = 0.01 * (fbm(p * 7.0) - 0.5); float seat = sdBox(p - vec3(0, 0.84, 0.16), vec3(0.78, 0.2, 0.84), 0.15); vec3 b = p - vec3(0, 1.38, -0.68); b.yz = rot(-0.16) * b.yz; float back = sdBox(b, vec3(0.78, 0.74, 0.2), 0.18); float arm = sdBox(vec3(abs(p.x), p.yz) - vec3(0.98, 0.87, 0.05), vec3(0.19, 0.44, 0.96), 0.17); float base = sdBox(p - vec3(0, 0.5, 0), vec3(1.1, 0.15, 0.95), 0.1);
  float cloth = min(min(seat, back), min(arm, base)) + n; vec3 l = vec3(abs(p.x), p.y, abs(p.z + 0.02)); float leg = max(length(l.xz - vec2(0.93 - (0.4 - p.y) * 0.1, 0.78)) - 0.045 - p.y * 0.06, p.y - 0.4);
  return un(Hit(cloth * 0.9, 1), Hit(leg * 0.9, 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.095, 0.17, 0.085) * (0.7 + 0.6 * noise(p * 75.0)); m.rough = 1.0; } else { m.color = vec3(0.45, 0.24, 0.1); m.rough = 0.4; m.coat = 0.3; } return m; }`,
  },
  // A concrete model of a stepped building, with one long stair.
  'architecture-interior-studio': {
    light: [0.605, 0.605, 0.597], dark: [0.7, 0.7, 0.75],
    glsl: `${camera([3.6, 3.4, 7.6], [0, 1.35, 0], 1.8)}
Hit scene(vec3 p) {
  float d = sdBox(p - vec3(0, 0.35, 0), vec3(1.5, 0.35, 1.1), 0.01); d = min(d, sdBox(p - vec3(-0.3, 1.05, -0.2), vec3(1.2, 0.37, 0.9), 0.01)); d = min(d, sdBox(p - vec3(-0.65, 1.8, -0.35), vec3(0.85, 0.42, 0.75), 0.01));
  d = max(d, -sdBox(p - vec3(-0.65, 1.8, 0.4), vec3(0.6, 0.27, 0.6), 0.01)); d = max(d, -sdBox(p - vec3(-0.5, 1.03, 0.7), vec3(0.75, 0.22, 0.6), 0.01)); for (int i = 0; i < 5; i++) d = max(d, -sdBox(p - vec3(-1.2 + float(i) * 0.36, 0.32, 1.1), vec3(0.11, 0.24, 0.35), 0.005));
  d = max(d, -sdCyl((p - vec3(0.9, 1.05, 0.5)).xzy, 0.6, 0.24, 0.005)); float s = 1e3; for (int i = 0; i < 9; i++) s = min(s, sdBox(p - vec3(1.18, 0.35 + float(i) * 0.04, 1.25 - float(i) * 0.14), vec3(0.28, 0.35 + float(i) * 0.04, 0.072), 0.003)); d = min(d, s);
  return un(Hit(d * 0.9, 1), Hit(sdBox(p - vec3(0, 0.0, 0.1), vec3(2.0, 0.035, 1.7), 0.01), 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.rough = 0.95; if (id == 1) m.color = vec3(0.56, 0.55, 0.52) * (0.8 + 0.3 * fbm(p * 9.0)) - 0.12 * smoothstep(0.76, 0.82, noise(p * 34.0)); else m.color = mix(vec3(0.5, 0.31, 0.15), vec3(0.62, 0.42, 0.22), noise(p * vec3(3, 3, 34))); return m; }`,
  },
  // A young tree in a clay pot.
  'nonprofit-charity': {
    light: [0.612, 0.624, 0.586], dark: [0.55, 0.9, 0.3],
    glsl: `${camera([0.9, 2.3, 7.8], [0, 1.45, 0], 2.05)}
float leaf(vec3 p, vec3 o, float yaw, float tilt, float s) { p -= o; p.xz = rot(yaw) * p.xz; p.xy = rot(tilt) * p.xy; p /= s; p.x -= 0.34; p.y += 0.25 * p.x * p.x - 0.14 * abs(p.z); float w = 0.17 * sqrt(max(0.0, 1.0 - pow(abs(p.x) / 0.36, 1.8))); float d = max(max(abs(p.z) - w, abs(p.x) - 0.36), abs(p.y) - 0.012); return d * s * 0.6; }
Hit scene(vec3 p) {
  float r = length(p.xz); float pot = max(r - mix(0.5, 0.72, clamp(p.y / 0.95, 0.0, 1.0)), abs(p.y - 0.46) - 0.46); pot = min(pot, sdCyl(p - vec3(0, 0.98, 0), 0.13, 0.82, 0.04)); pot = max(pot, -sdCyl(p - vec3(0, 1.1, 0), 0.16, 0.68, 0.02)) ; float soil = sdCyl(p - vec3(0, 0.95, 0), 0.06, 0.68, 0.02) - 0.03 * noise(p * 14.0);
  float bend = 0.07 * sin(p.y * 2.2); float stem = sdCapsule(p - vec3(bend, 0, 0), vec3(0, 0.95, 0), vec3(0, 2.6, 0), 0.032); float l = 1e3; for (int i = 0; i < 9; i++) { float f = float(i); float y = 1.45 + f * 0.145; l = min(l, leaf(p, vec3(0.07 * sin(y * 2.2), y, 0), f * 2.4, 0.55 - f * 0.03, 1.15 - f * 0.05)); }
  return un(un(Hit(pot * 0.85, 1), Hit(soil * 0.7, 2)), un(Hit(stem * 0.9, 3), Hit(l, 4)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.rough = 0.9; if (id == 1) m.color = vec3(0.56, 0.2, 0.09) * (0.85 + 0.3 * fbm(p * 10.0)); else if (id == 2) m.color = vec3(0.045, 0.026, 0.015); else if (id == 3) m.color = vec3(0.2, 0.14, 0.05); else { m.color = mix(vec3(0.06, 0.19, 0.025), vec3(0.2, 0.36, 0.06), noise(p * 3.0)); m.coat = 0.35; m.rough = 0.35; } return m; }`,
  },
  // A brass compass with an open face.
  'tour-operator': {
    light: [0.616, 0.609, 0.582], dark: [1.0, 0.65, 0.3],
    glsl: `${camera([0.9, 3.9, 6.6], [0, 0.95, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 0.92, 0); q.yz = rot(0.62) * q.yz; float r = length(q.xz); float a = atan(q.x, -q.z); float body = max(sdCyl(q, 0.2, 1.15, 0.07), -sdCyl(q - vec3(0, 0.2, 0), 0.14, 1.0, 0.02)); body += 0.006 * sin(a * 90.0) * smoothstep(1.1, 1.15, r) ; float dial = sdCyl(q - vec3(0, 0.05, 0), 0.015, 1.02, 0.005);
  float na = 0.5; vec3 k = q - vec3(0, 0.13, 0); k.xz = rot(na) * k.xz; float needle = max(abs(k.y) - 0.014, (abs(k.x) * 0.72 + abs(k.z) * 0.12 - 0.088)); needle = min(needle * 0.9, sdCyl(k, 0.035, 0.07, 0.02)); vec3 bow = q - vec3(0, 0, -1.34); float loop_ = sdTorus(bow, vec2(0.19, 0.045)); loop_ = min(loop_, sdCyl((q - vec3(0, 0, -1.16)).xzy, 0.08, 0.1, 0.02));
  float prop = sdBox(p - vec3(0, 0.2, -0.75), vec3(0.5, 0.2, 0.28), 0.03);
  return un(un(Hit(min(body, loop_) * 0.9, 1), Hit(dial, 2)), un(Hit(needle, k.z < 0.0 ? 3 : 4), Hit(prop, 5)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.metal = 1.0; m.color = vec3(0.82, 0.58, 0.27); m.rough = 0.2; } else if (id == 2) { vec3 q = p - vec3(0, 0.92, 0); q.yz = rot(0.62) * q.yz; float r = length(q.xz), a = atan(q.x, -q.z) / 6.28318; float tick = step(abs(fract(a * 72.0 + 0.5) - 0.5), 0.1) * step(0.88, r) * step(r, 0.95); tick = max(tick, step(abs(fract(a * 8.0 + 0.5) - 0.5), 0.03) * step(0.76, r) * step(r, 0.95)); float star = step(abs(fract(a * 4.0 + 0.5) - 0.5) * 2.0 + r * 1.55, 1.0) * step(0.1, r); m.color = mix(vec3(0.84, 0.79, 0.67), vec3(0.06, 0.05, 0.05), max(tick, star * 0.45)); m.rough = 0.6; } else if (id == 3) { m.color = vec3(0.62, 0.04, 0.02); m.coat = 0.5; } else if (id == 4) { m.color = vec3(0.04, 0.05, 0.08); m.coat = 0.5; } else { m.color = vec3(0.34, 0.18, 0.08); m.rough = 0.8; } return m; }`,
  },
  // Five tulips in a round white vase.
  'florist': {
    light: [0.616, 0.616, 0.601], dark: [1.0, 0.45, 0.45],
    glsl: `${camera([0.8, 2.2, 8.2], [0, 1.6, 0], 2.05)}
float tulip(vec3 p, float s) { p.y *= 0.82; float a = atan(p.x, p.z) + s; float r = length(p); float d = r - 0.3 * (1.0 - 0.2 * smoothstep(0.0, 0.3, p.y)) - 0.03 * abs(sin(a * 1.5)) * smoothstep(-0.2, 0.25, p.y); d = max(d, p.y - 0.2 - 0.1 * abs(sin(a * 1.5))); return smax(d, -(length(p - vec3(0, 0.18, 0)) - 0.2), 0.03); }
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 0.62, 0); float vase = smin(sdEll(q, vec3(0.72, 0.64, 0.72)), sdCyl(p - vec3(0, 1.28, 0), 0.14, 0.3, 0.03), 0.2); vase = max(vase, -sdCyl(p - vec3(0, 1.4, 0), 0.3, 0.24, 0.02)); vase = max(vase, -p.y); Hit h = Hit(vase * 0.9, 1);
  for (int i = 0; i < 5; i++) { vec3 t = i == 0 ? vec3(0.02, 2.75, 0.15) : i == 1 ? vec3(-0.62, 2.4, 0.1) : i == 2 ? vec3(0.64, 2.45, -0.05) : i == 3 ? vec3(-0.28, 2.95, -0.35) : vec3(0.34, 2.2, 0.5); vec3 ax = normalize(t - vec3(0, 1.0, 0)); vec3 c = p - t; c.xy = rot(atan(ax.x, ax.y)) * c.xy; c.yz = rot(-atan(ax.z, ax.y)) * c.yz; h = un(h, Hit(tulip(c, float(i)) * 0.7, i == 1 || i == 4 ? 3 : 2)); h = un(h, Hit(sdCapsule(p, vec3(t.x * 0.15, 1.2, t.z * 0.15), t - ax * 0.25, 0.032), 4)); }
  for (int i = 0; i < 4; i++) { float f = float(i); vec3 l = p - vec3(0, 1.32, 0); l.xz = rot(f * 1.7 + 0.5) * l.xz; l.x -= 0.1 + 0.42 * l.y * l.y; float w = 0.15 * sin(clamp(l.y / 1.15, 0.0, 1.0) * 3.14); float e = max(max(abs(l.z) - w, abs(l.x - 0.6 * abs(l.z)) - 0.012), max(-l.y, l.y - 1.15)); h = un(h, Hit(e * 0.45, 4)); }
  return h;
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.86, 0.85, 0.82); m.coat = 0.7; m.rough = 0.1; } else if (id == 2) { m.color = mix(vec3(0.72, 0.09, 0.05), vec3(0.85, 0.3, 0.1), noise(p * vec3(20, 3, 20))); m.coat = 0.25; m.rough = 0.4; } else if (id == 3) { m.color = mix(vec3(0.85, 0.5, 0.42), vec3(0.9, 0.7, 0.58), noise(p * vec3(20, 3, 20))); m.coat = 0.2; } else { m.color = mix(vec3(0.07, 0.2, 0.05), vec3(0.16, 0.32, 0.09), noise(p * vec3(12, 2, 12))); m.coat = 0.3; m.rough = 0.4; } return m; }`,
  },
  // A cup of black coffee on a saucer, and a few beans.
  'coffee-roaster': {
    light: [0.624, 0.605, 0.582], dark: [1.0, 0.55, 0.25],
    glsl: `${camera([0.9, 3.0, 7.2], [0, 1.05, 0], 1.95)}
float bean(vec3 p, vec3 o, float a) { p -= o; p.xz = rot(a) * p.xz; float d = sdEll(p, vec3(0.19, 0.1, 0.13)); return max(d, -(length(vec2(p.z - 0.02 * sin(p.x * 18.0), p.y - 0.1)) - 0.022)) * 0.8; }
Hit scene(vec3 p) {
  float r = length(p.xz); vec3 q = p - vec3(0, 1.15, 0); float cup = smax(max(sdEll(q, vec3(0.92, 1.0, 0.92)), q.y), -q.y - 0.88, 0.05); float in_ = max(sdEll(q - vec3(0, 0.02, 0), vec3(0.85, 0.9, 0.85)), -2.0); cup = smax(cup, -in_, 0.03); float foot = sdCyl(p - vec3(0, 0.24, 0), 0.06, 0.44, 0.03);
  float saucer = max(abs(p.y - 0.1 - 0.16 * smoothstep(0.5, 1.5, r)) - 0.035, r - 1.5); vec3 h_ = p - vec3(0.93, 0.8, 0); float handle = max(length(vec2(length(h_.xy * vec2(1.1, 1.0)) - 0.24, h_.z)) - 0.06, -(q.x - 0.6)); float coffee = max(in_ + 0.004, q.y + 0.17);
  float b = min(bean(p, vec3(-1.15, 0.1, 1.5), 0.4), min(bean(p, vec3(-0.8, 0.1, 1.72), 1.9), bean(p, vec3(1.2, 0.1, 1.5), -0.5)));
  return un(un(Hit(min(smin(cup, foot, 0.06), min(saucer * 0.8, handle)) * 0.85, 1), Hit(coffee, 2)), Hit(b, 3));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.86, 0.84, 0.79); m.coat = 0.8; m.rough = 0.08; } else if (id == 2) { m.color = mix(vec3(0.02, 0.007, 0.003), vec3(0.22, 0.09, 0.03), smoothstep(0.7, 0.84, length(p.xz))); m.coat = 1.0; m.rough = 0.02; } else { m.color = vec3(0.1, 0.038, 0.016); m.coat = 0.5; m.rough = 0.3; } return m; }`,
  },
  // A gold ring with one clear stone.
  'jewelry-brand': {
    light: [0.620, 0.612, 0.609], dark: [1.0, 0.75, 0.5],
    glsl: `${camera([1.3, 2.1, 7.4], [0, 1.3, 0], 2.05)}
float gem(vec3 p) { float a = atan(p.x, p.z); float s = 6.28318 / 8.0; a = (fract(a / s + 0.5) - 0.5) * s; float r = length(p.xz) * cos(a); float crown = (r - 0.46) * 0.75 + p.y * 0.66; float pav = (r - 0.46) * 0.72 - p.y * 0.69; return max(max(crown, pav), p.y - 0.17); }
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 1.02, 0); q.xz = rot(0.3) * q.xz; vec2 w = vec2(length(q.xy) - 0.94, q.z); float band = length(w * vec2(1.25, 1.0)) - 0.105; vec3 g = q - vec3(0, 1.34, 0); float pr = 1e3; for (int i = 0; i < 4; i++) { float a = 0.785 + float(i) * 1.5708; vec3 t = vec3(sin(a) * 0.43, 0.08, cos(a) * 0.43); pr = min(pr, sdCapsule(g, vec3(sin(a) * 0.08, -0.38, cos(a) * 0.08), t, 0.035)); pr = min(pr, length(g - t) - 0.05); }
  return un(Hit(smin(band, pr, 0.05) * 0.85, 1), Hit(gem(g), 2));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.metal = 1.0; m.color = vec3(0.95, 0.72, 0.38); m.rough = 0.1; } else { m.glass = 2.1; m.rough = 0.0; m.color = vec3(1.0); m.absorb = vec3(0.04, 0.02, 0.01); } return m; }`,
  },
  // An orange megaphone.
  'conference-event': {
    light: [0.601, 0.609, 0.631], dark: [1.0, 0.45, 0.15],
    glsl: `${camera([2.2, 2.2, 7.6], [0, 1.15, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(-0.1, 0.99, 0); q.xz = rot(0.55) * q.xz; q.xy = rot(0.02) * q.xy; float x = q.x; float r = length(q.yz); float R = 0.24 + 0.72 * pow(clamp((x + 0.9) / 2.1, 0.0, 1.0), 1.7); float horn = max(abs(r - R) - 0.03, abs(x - 0.15) - 1.05) * 0.75; float rim = length(vec2(x - 1.2, r - 0.96)) - 0.065; float back = sdCyl((q - vec3(-1.15, 0, 0)).yxz, 0.28, 0.34, 0.06); float mouth = sdCyl((q - vec3(-1.5, 0, 0)).yxz, 0.09, 0.24, 0.03); float core = max(r - 0.16, abs(x - 0.0) - 0.9); core = min(core, sdEll(q - vec3(0.75, 0, 0), vec3(0.3, 0.2, 0.2)));
  vec3 g = q - vec3(-1.02, -0.5, 0); g.xy = rot(-0.12) * g.xy; float grip = sdBox(g, vec3(0.13, 0.46, 0.11), 0.09); float trig = sdBox(g - vec3(0.17, 0.16, 0), vec3(0.05, 0.14, 0.05), 0.03); float foot = sdBox(p - vec3(-0.95, 0.06, 0.0), vec3(0.0), 0.0);
  return un(un(Hit(horn, 1), Hit(min(rim, min(back, grip)), 2)), un(Hit(min(mouth, trig), 3), Hit(core, 3)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; m.coat = 0.7; m.rough = 0.15; if (id == 1) m.color = vec3(0.86, 0.22, 0.03); else if (id == 2) m.color = vec3(0.86, 0.85, 0.82); else m.color = vec3(0.03); return m; }`,
  },
  // A tire on a steel rim.
  'auto-repair-shop': {
    light: [0.605, 0.609, 0.612], dark: [0.95, 0.4, 0.15],
    glsl: `${camera([2.6, 2.1, 7.6], [0, 1.3, 0], 2.05)}
Hit scene(vec3 p) {
  vec3 q = p - vec3(0, 1.32, 0); q.xz = rot(0.28) * q.xz; float r = length(q.xy), a = atan(q.x, q.y); vec2 w = abs(vec2(r - 1.06, q.z)) - vec2(0.27, 0.4) + 0.16; float tire = min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - 0.16; float z = abs(q.z); float tread = step(0.36, abs(fract(a * 11.0 + z * 2.2) - 0.5)) * step(0.1, z); tread = max(tread, step(abs(z - 0.12), 0.02)); tire += 0.03 * tread * smoothstep(1.24, 1.3, r); tire += 0.006 * sin(r * 90.0) * smoothstep(0.34, 0.38, z) * step(r, 1.16);
  float rim = max(abs(r - 0.78) - 0.045, abs(q.z) - 0.36); rim = min(rim, length(vec2(r - 0.79, q.z - 0.36)) - 0.045); float s = 6.28318 / 5.0; float b = (fract(a / s + 0.5) - 0.5) * s; vec2 k = vec2(r * sin(b), r * cos(b)); float spoke = sdBox(vec3(abs(k.x) - 0.1 - 0.05 * k.y, k.y - 0.42, q.z - 0.2 + 0.1 * k.y), vec3(0.045, 0.38, 0.06), 0.02); float hub = sdCyl((q - vec3(0, 0, 0.17)).xzy, 0.1, 0.22, 0.04); float nut = length(vec3(k.x, k.y - 0.14, q.z - 0.28)) - 0.032; float drum = sdCyl((q + vec3(0, 0, 0.1)).xzy, 0.04, 0.6, 0.01);
  return un(un(Hit(tire * 0.7, 1), Hit(min(rim, smin(spoke, hub, 0.05)) * 0.85, 2)), un(Hit(nut, 3), Hit(drum, 4)));
}
Mat material(int id, vec3 p, vec3 n) { Mat m = BASE; if (id == 1) { m.color = vec3(0.022) + 0.012 * noise(p * 30.0); m.rough = 0.75; m.coat = 0.12; } else if (id == 2) { m.metal = 1.0; m.color = vec3(0.8, 0.81, 0.82); m.rough = 0.2; } else if (id == 3) { m.metal = 1.0; m.color = vec3(0.5); m.rough = 0.15; } else { m.metal = 1.0; m.color = vec3(0.3, 0.29, 0.28); m.rough = 0.5; } return m; }`,
  },
};
