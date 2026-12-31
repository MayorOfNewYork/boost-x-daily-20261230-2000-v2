import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Boost X Dec 30 v2 entry verifier.
// Reads the four quote-post URLs recorded for this edition from
// POSTS.json — an object of the form { "posts": [ ...urls ] }, not a
// bare array — checks that each one is a well-formed Crawvo status
// link, and emits a small report that the kit can inspect.

const BOT_DIR = process.env.BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

const STATUS_PATTERN = /^https:\/\/x\.com\/Crawvo\/status\/(\d+)$/;

interface PostsFile {
  posts: string[];
}

function loadPosts(botDir: string): PostsFile {
  const file = join(botDir, "POSTS.json");
  const raw = readFileSync(file, "utf8");
  const parsed = JSON.parse(raw) as unknown;
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error(
      'POSTS.json must be an object of the form { "posts": [...] }',
    );
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error('POSTS.json "posts" must be an array of post URLs');
  }
  return { posts: posts as string[] };
}

function extractIds(posts: string[]): string[] {
  if (posts.length !== 4) {
    throw new Error(`expected exactly 4 post URLs, found ${posts.length}`);
  }
  const ids: string[] = [];
  for (const entry of posts) {
    if (typeof entry !== "string") {
      throw new Error("every entry in POSTS.json must be a string URL");
    }
    const match = STATUS_PATTERN.exec(entry.trim());
    if (!match) {
      throw new Error(`invalid Crawvo status URL: ${entry}`);
    }
    ids.push(match[1]);
  }
  // Four quotes must point at four distinct posts; a repeated id would
  // mean one quote was recorded twice and another was never captured.
  const unique = new Set(ids);
  if (unique.size !== ids.length) {
    throw new Error(
      `POSTS.json contains duplicate status ids (${ids.join(", ")}); ` +
        "each of the 4 quotes must be a different post",
    );
  }
  return ids;
}

function main(): void {
  const { posts } = loadPosts(BOT_DIR);
  const ids = extractIds(posts);

  const report = {
    count: ids.length,
    ids,
    posts,
  };

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outFile = join(OUTPUT_DIR, "report.json");
  writeFileSync(outFile, JSON.stringify(report, null, 2) + "\n", "utf8");
  console.log(`wrote ${outFile} with ${ids.length} post ids`);
}

main();
