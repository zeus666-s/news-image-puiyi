// Curated editorial snapshot of the world on 27 November 2026.
// Stories: Kuwait drone strike, US Iran blockade, Houthi targets, Kyiv barrage,
// EU budget deadlock, Bank of Korea hike, orbital data centres, Quebec ruling,
// Congo Ebola, Thanksgiving storms. Sources: AP, Reuters, Anadolu, Argus, BBC.
// The repository carries the finished 1024x1024 PNG; this program only places it
// where the harness expects it, with a few invariants so a broken copy fails loudly.
import { copyFileSync, mkdirSync, statSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

const bytes = readFileSync(source);
if (bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
  throw new Error('entry.png is not a PNG');
}
if (bytes.readUInt32BE(16) !== 1024 || bytes.readUInt32BE(20) !== 1024) {
  throw new Error('entry.png must be 1024x1024');
}
if (bytes.length > 1024 * 1024) {
  throw new Error('entry.png exceeds the 1 MiB limit');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
if (statSync(target).size !== bytes.length) {
  throw new Error('copy verification failed');
}
