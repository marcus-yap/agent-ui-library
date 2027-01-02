import { CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'pixel-dissolve-swap',
  title: 'Pixel dissolve between images',
  category: 'spatial-motion',
  renderMode: 'canvas',
  origin: 'tiktok',
  summary: 'The image breaks into large pixels, the blocks change to the next image in random order, and it comes back into focus.',
  whenToUse: 'A cover, a gallery, or a before-and-after image, where the change itself is part of the show.',
  prompt: 'Swap two images with a pixel dissolve on one <canvas>, 750ms in total. Raise the block size in steps of 1, 2, 4, 8, 16px up to the middle, then bring it back down in the same steps. To draw blocks, draw the image very small, then draw it back large with imageSmoothingEnabled = false. Divide the picture into 16px cells and give each cell a random moment between 25% and 75%. Before its moment a cell shows the old image, after it the new one. Draw both images at the same block size in each frame. End with the new image at full quality. Both images must be loaded before it starts. If the person asks for the next image during the change, finish this one at once and start the next. Scale the canvas for the screen density. Give the canvas role="img" and a label that changes with the image. With reduced motion, cross-fade over 150ms. Use it on one image at a time.',
  timingSpec: '750ms · blocks 1 → 16 → 1px · cells change from 25% to 75%',
  interactionHint: 'Next photo',
  dos: [
    'Load the next image before the change starts.',
    'Use block sizes that double, so the grid lines stay in place.',
    'Update the text label in the same moment as the image.',
  ],
  donts: [
    'Do not run it by itself on a loop.',
    'Do not use it on images that people compare in detail.',
    'Do not draw thousands of separate DOM elements. Use one canvas.',
  ],
  codeSnippet: `const CELL = 16;

/** Draw small, then enlarge with smoothing off: that is the whole pixel effect. */
function drawBlocks(ctx: CanvasRenderingContext2D, image: CanvasImageSource, w: number, h: number, block: number, small: HTMLCanvasElement) {
  small.width = Math.ceil(w / block);
  small.height = Math.ceil(h / block);
  small.getContext('2d')!.drawImage(image, 0, 0, small.width, small.height);
  ctx.imageSmoothingEnabled = block === 1;
  ctx.drawImage(small, 0, 0, small.width * block, small.height * block);
}

export function pixelDissolve(ctx: CanvasRenderingContext2D, from: CanvasImageSource, to: CanvasImageSource, w: number, h: number) {
  const columns = Math.ceil(w / CELL);
  const turn = Array.from({ length: columns * Math.ceil(h / CELL) }, () => 0.25 + Math.random() * 0.5);
  const small = document.createElement('canvas');
  const began = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const t = Math.min(1, Math.max(0, (now - began) / 750));
    if (t === 1) return void ctx.drawImage(to, 0, 0, w, h); // finish at full quality
    const block = 2 ** Math.round(Math.log2(CELL) * Math.min(1, Math.sin(Math.PI * t) * 1.25));
    drawBlocks(ctx, from, w, h, block, small);
    ctx.save();
    ctx.beginPath();
    turn.forEach((when, i) => {
      if (t >= when) ctx.rect((i % columns) * CELL, Math.floor(i / columns) * CELL, CELL, CELL);
    });
    ctx.clip(); // only the cells whose moment has passed
    drawBlocks(ctx, to, w, h, block, small);
    ctx.restore();
    frame = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(frame);
}`,
  tags: ['pixel', 'dissolve', 'image', 'gallery', 'canvas', 'transition'],
  source: CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS,
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['landing-page'],
  whyItWorks:
    'At the largest block size both images are only color, so the change between them is easy to accept. Random order avoids a hard line across the picture, and the return to sharp detail draws attention to the new image.',
  implementationGuide:
    'Web: one 2D canvas is enough for one picture. For full-screen images, do the same in a WebGL fragment shader. iOS: a SwiftUI .layerEffect Metal shader. Android: a RuntimeShader (AGSL) on Android 13 and later.',
  accessibilityNotes:
    'Update aria-label when the picture changes. Reduced motion uses a short fade. The blocks must not flash: change each cell only once.',
  realWorldExamples: [],
};
