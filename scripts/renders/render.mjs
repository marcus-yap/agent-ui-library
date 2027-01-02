/**
 * Renders the studio images in src/assets/renders. Not part of the build: run it on a computer with a graphics card.
 *   node scripts/renders/render.mjs [id,id] [samples] [size]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { SCENES } from './scenes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUT ?? path.join(here, '..', '..', 'src', 'assets', 'renders');
const ids = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2].split(',') : Object.keys(SCENES);
const samples = Number(process.argv[3] ?? 800);
const size = Number(process.argv[4] ?? 1000);
const template = fs.readFileSync(path.join(here, 'tracer.glsl'), 'utf8');
const unknown = ids.filter((id) => !SCENES[id]);
if (unknown.length > 0) throw new Error(`Unknown scenes: ${unknown.join(', ')}`);
fs.mkdirSync(outDir, { recursive: true });

// The defaults fit Windows. Elsewhere, Playwright's own Chromium and its choice of graphics API work.
const onWindows = process.platform === 'win32';
const browser = await chromium.launch({
  channel: process.env.CHANNEL ?? (onWindows ? 'msedge' : undefined),
  args: [...(onWindows ? ['--use-angle=d3d11'] : []), '--enable-gpu', '--ignore-gpu-blocklist', '--force_high_performance_gpu'],
});
try {
  const page = await browser.newPage();
  for (const id of ids) {
    for (const mode of (process.env.MODE ?? 'light,dark').split(',')) {
      const scene = SCENES[id];
      const started = Date.now();
      const url = await page.evaluate(
        async ({ source, dark, tint, samples, size }) => {
          const canvas = Object.assign(document.createElement('canvas'), { width: size, height: size });
          const gl = canvas.getContext('webgl2', { powerPreference: 'high-performance', preserveDrawingBuffer: true });
          gl.getExtension('EXT_color_buffer_float');
          gl.getExtension('EXT_float_blend');
          const program = (fragment) => {
            const p = gl.createProgram();
            for (const [type, text] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'], [gl.FRAGMENT_SHADER, fragment]]) {
              const s = gl.createShader(type);
              gl.shaderSource(s, text);
              gl.compileShader(s);
              if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
              gl.attachShader(p, s);
            }
            gl.linkProgram(p);
            if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link failed');
            return p;
          };
          const tracer = program(source);
          // ACES-like curve, then a little grain so that gradients do not band.
          const show = program(`#version 300 es
precision highp float; uniform sampler2D t; uniform float n; out vec4 o;
void main(){ vec3 c = texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb / n * 0.8; c = clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.); c = mix(vec3(dot(c, vec3(.2126,.7152,.0722))), c, 0.86); c = mix(c*12.92, 1.055*pow(c, vec3(1./2.4))-.055, step(.0031308, c));
 float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453)-.5; o = vec4(c + g*0.012, 1.); }`);
          const texture = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, size, size);
          for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, key, gl.NEAREST); // float textures cannot be smoothed
          const fb = gl.createFramebuffer();
          gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
          gl.viewport(0, 0, size, size);
          gl.useProgram(tracer);
          gl.uniform2f(gl.getUniformLocation(tracer, 'uSize'), size, size);
          gl.uniform1i(gl.getUniformLocation(tracer, 'uDark'), dark ? 1 : 0);
          gl.uniform3fv(gl.getUniformLocation(tracer, 'uTint'), tint);
          const frame = gl.getUniformLocation(tracer, 'uFrame');
          gl.enable(gl.BLEND);
          gl.enable(gl.SCISSOR_TEST);
          gl.blendFunc(gl.ONE, gl.ONE);
          // Small tiles keep each draw short, so the computer stays usable.
          const tile = Math.ceil(size / 4);
          const pixel = new Uint8Array(4);
          for (let s = 0; s < samples; s += 1) {
            gl.uniform1i(frame, s);
            for (let y = 0; y < size; y += tile) for (let x = 0; x < size; x += tile) { gl.scissor(x, y, tile, tile); gl.drawArrays(gl.TRIANGLES, 0, 3); }
            if (s % 4 === 3) { gl.finish(); await new Promise((r) => setTimeout(r, 0)); }
          }
          gl.disable(gl.SCISSOR_TEST);
          gl.disable(gl.BLEND);
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.useProgram(show);
          gl.uniform1f(gl.getUniformLocation(show, 'n'), samples);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
          const data = canvas.toDataURL('image/png');
          const info = gl.getExtension('WEBGL_debug_renderer_info');
          const name = gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
          gl.getExtension('WEBGL_lose_context').loseContext();
          return { data, name };
        },
        { source: template.replace('//SCENE', scene.glsl), dark: mode === 'dark', tint: scene[mode], samples, size },
      );
      const file = path.join(outDir, `${id}-${mode}.webp`);
      await sharp(Buffer.from(url.data.split(',')[1], 'base64')).webp({ quality: 80, effort: 6 }).toFile(file);
      console.log(`${id} ${mode}: ${((Date.now() - started) / 1000).toFixed(1)}s, ${Math.round(fs.statSync(file).size / 1024)} KB, ${url.name.match(/NVIDIA[^(,]*|Intel[^(,]*/)?.[0]}`);
    }
  }
} finally {
  await browser.close();
}
