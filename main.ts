// The First $1,000 Playbook — one-line entry for make.fun.
// Writes the playbook to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 475 characters, within the 900-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "Day 1: list 30 small online shops and offer a $50 AI-written product-description pack (10 listings, same-day delivery). Day 2-3: deliver the first 5 packs with an agent drafting from the shop's photos, you editing tone. Day 4: ask each happy shop for one referral and upsell a $100 weekly pack. Day 5-7: close 10 more shops at $50-100 each. Cost to start: $0 (free agent tiers + your own laptop). Money lands by bank transfer or QRIS on delivery, $1,000 once 15-20 shops pay.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
