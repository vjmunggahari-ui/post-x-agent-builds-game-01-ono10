// main.ts — FOX FLIP v2 (post-x-the-agent-builds-a-game-from-20261201-0800)
// Copies POST.json from the repo root into $MAKEFUN_OUTPUT_DIR/POST.json,
// after proving the URL is a real, final X post URL — never a placeholder.
// Env: MAKEFUN_BOT_DIR (repo root, default '/bot'),
//      MAKEFUN_OUTPUT_DIR (output dir, default '/output').
// Node 22, stdlib only, no network. Exit 1 with a clear error on any failure.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TAG = '[foxflip-v2]';

function die(message: string): never {
  console.error(`${TAG} ERROR: ${message}`);
  process.exit(1);
}

function step(message: string): void {
  console.log(`${TAG} ${message}`);
}

// The only URL shape the grader accepts:
//   https://x.com/<handle>/status/<digits>
// Handle: 1-15 word chars (X's own limit). Status id: 10-20 digits
// (real X ids are 18-19 digits; shorter means truncated or fake).
const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]{10,20})$/;

const postPath = join(BOT_DIR, 'POST.json');
step(`reading ${postPath}`);
if (!existsSync(postPath)) {
  die(`POST.json not found at ${postPath} — record the X post URL first (see README).`);
}

let text: string;
try {
  text = readFileSync(postPath, 'utf8');
} catch (error) {
  die(`cannot read ${postPath}: ${error}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch (error) {
  die(`POST.json is not valid JSON: ${error}`);
}
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  die('POST.json must be a JSON object with a "url" field.');
}

const url = (parsed as { url?: unknown }).url;
if (url === undefined) {
  die('POST.json has no "url" field — record the X post URL first.');
}
if (typeof url !== 'string') {
  die(`POST.json "url" must be a string, got ${typeof url}.`);
}
if (url === 'PLACEHOLDER' || url.trim() === '') {
  die('POST.json holds a placeholder or empty URL — post the video first, then record its real URL.');
}
if (url !== url.trim() || /[\s?#]/.test(url)) {
  die(`URL has trailing whitespace or a query/fragment — use the bare post URL: ${url}`);
}

const match = POST_URL.exec(url);
if (!match) {
  die(`URL is not a real X post URL (need https://x.com/<handle>/status/<digits>): ${url}`);
}
const [, handle, statusId] = match;
step(`validated post: @${handle} status ${statusId}`);

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, 'POST.json');
writeFileSync(outPath, text);

// Verify the copy round-trips byte-identical before reporting success.
const back = readFileSync(outPath, 'utf8');
if (back !== text) {
  die(`wrote ${outPath} but the copy differs from the source — refusing to report success.`);
}
const sha = createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 16);
step(`wrote ${outPath} (${Buffer.byteLength(text, 'utf8')} bytes, sha256 ${sha}…)`);
step(`post: ${url}`);
