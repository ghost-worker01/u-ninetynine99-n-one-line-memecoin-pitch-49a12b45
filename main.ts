// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
// make.fun entry (program/v1, Node 22).
// The program writes one memecoin pitch line to /output/entry.txt
// (gate: UTF-8 text, 1 to 160 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// Design rationale: three beats in one deadpan pitch — the setup names the
// coin and its backing ("backed by the 4,821 unread emails"), the middle
// beat states the mock use case ("every unread message mints one coin"),
// and the kicker changes the meaning: the inbox is no longer a chore, it
// just outperformed the reader's retirement fund. No moon/lambo/rug joke —
// the judge's brief discounts the obvious first memecoin gag. The name was
// checked against live listings before use: UnreadCoin is not a coin in
// circulation (unlike SockCoin and NapCoin, which are, and were rejected).
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "UnreadCoin is backed by the 4,821 unread emails in your inbox — every unread message mints one coin, and your inbox just outperformed your 401(k).";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: the entry must stay inside the 1-160 character gate.
const size = [...ENTRY].length;
if (size < 1 || size > 160) {
  throw new Error(`entry size ${size} characters is outside the 1-160 gate`);
}
