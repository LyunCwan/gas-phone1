// Phone at 1%: writes the dying phone's excuse to /output/entry.txt.
// Gate: 1-140 characters, one funny English line in the phone's voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I survived 400 tabs, your ex's 2am texts and a surprise update — but sure, blame me for dying at 1% while the charger sits RIGHT THERE.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("empty");
  if (text.length > 140) throw new Error(`${text.length} chars, over 140`);
  if (!text.includes("1%")) throw new Error("must mention 1%");
}

validate(LINE);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
