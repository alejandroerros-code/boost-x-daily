// Boost-posts entry for make.fun (Node 22, standard library only).
//
// The entry is the posts themselves: up to 4 posts of your own on X, all from
// one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your
// play code in each one's own words. This program only hands in their
// addresses: it sanity-checks POSTS.json (1 to 4 post addresses, each a real
// x.com/twitter.com status URL, no duplicates, all from one account) and
// copies it to the output directory. It prints nothing on success and exits 0.
// Run it twice and it writes the same bytes both times.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A post address as X's Share button gives it. The <id> alternative lets the
// starter's placeholder pass this check before the real posts are filled in.
const POST_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/(\d+|<id>)$/;

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail('not valid JSON');
}
if (typeof data !== 'object' || data === null) {
  fail('must be a JSON object');
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('must hold a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`must name 1 to 4 posts, found ${posts.length}`);
}

const seenIds = new Set<string>();
const handles = new Set<string>();
let placeholder = false;
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`not a post address: ${String(post)}`);
  }
  const id = post.split('/status/')[1];
  if (id === '<id>') {
    // The starter's placeholder: fine for a local run, but the house refuses
    // it, so warn instead of failing — the real addresses replace it.
    placeholder = true;
  }
  if (seenIds.has(id)) {
    fail(`post listed twice: ${id}`);
  }
  seenIds.add(id);
  handles.add(post.split('/')[3]);
}
if (handles.size !== 1) {
  fail('all posts must come from one X account');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
if (placeholder) {
  console.error(
    'warning: POSTS.json still holds the placeholder address — replace it with your posts\' addresses before submitting.',
  );
}
