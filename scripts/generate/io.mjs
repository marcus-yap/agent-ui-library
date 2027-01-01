import fs from 'node:fs';
import path from 'node:path';
import { publicDir, rootDir } from './config.mjs';

// Tracks whether this run changed any output, so an unchanged run keeps the sitemap dates
// and CI can compare regenerated files with the committed ones.
let outputChanged = false;
export const hasChanges = () => outputChanged;

export const toJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

function writeGenerated(filePath, content) {
  const previous = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null;
  if (previous === content) return;
  outputChanged = true;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

/** Write a generated file that the site serves. */
export const writePublic = (relPath, content) => writeGenerated(path.join(publicDir, relPath), content);

/** Write a generated file by its path from the repository root. */
export const writeRoot = (relPath, content) => writeGenerated(path.join(rootDir, relPath), content);

/** Mirror a hand-written repository file into `public/` so the site can serve it. */
export const copyToPublic = (relPath) => writePublic(relPath, fs.readFileSync(path.join(rootDir, relPath), 'utf8'));

/** Replace the text between `<!-- AUTO:marker:START/END -->` in a root file. */
export function syncMarkedBlock(relPath, marker, replacement) {
  const src = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  const startTag = `<!-- AUTO:${marker}:START -->`;
  const endTag = `<!-- AUTO:${marker}:END -->`;
  const startIdx = src.indexOf(startTag);
  const endIdx = src.indexOf(endTag);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing auto-sync marker "${marker}" in ${relPath}`);
  }
  const before = src.slice(0, startIdx + startTag.length);
  const after = src.slice(endIdx);
  writeRoot(relPath, `${before}\n${replacement}\n${after}`);
}
