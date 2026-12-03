// news-image-20261203: a one-day newspaper front page for Thursday 3 December 2026.
// The picture is entry.png beside this file; this program copies it to /output/entry.png.
// Node 22, standard library only. No network, no randomness: every run writes the same bytes,
// so the two grader runs agree byte for byte.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { closeSync, copyFileSync, fstatSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

// The output name stays entry.png whatever the format: the gate tells a PNG from a JPEG
// by the file's first bytes, not by its name.
const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(source, join(outDir, 'entry.png'));

// Warn on stderr when the picture would fail the competition gate (too big, or neither
// a PNG nor a JPEG). The gate itself decides; this only surfaces the problem locally.
for (const line of gateWarnings(source)) console.error(line);

// ---- gate warnings: byte cap and pixel cap, read from the file's own header ----

function gateWarnings(file: URL): string[] {
  const MAX_BYTES = 1048576;
  const MAX_SIDE = 1024;
  const fd = openSync(file, 'r');
  let size: number;
  let head: Buffer;
  try {
    size = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(size, 65536));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const dims = imageDimensions(head);
  const problems: string[] = [];
  if (size > MAX_BYTES) {
    problems.push(`entry.png is ${size.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`);
  }
  if (dims === null) {
    problems.push('entry.png is neither a PNG nor a JPEG');
  } else if (dims.width > MAX_SIDE || dims.height > MAX_SIDE) {
    problems.push(`entry.png is ${dims.width}x${dims.height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
  return problems;
}

/** Width and height from a PNG IHDR or a JPEG frame header, or null when neither. */
function imageDimensions(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngSig.every((v, i) => b[i] === v)) {
    return { width: u32(16), height: u32(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}
