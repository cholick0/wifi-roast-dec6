import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My Wi-Fi has a heckler's timing: five bars, green light, then drops to 'Connected, no internet' right as I unmute to sound competent.";

const characterCount = Array.from(line).length;
if (characterCount < 1 || characterCount > 180 || line.trim().length === 0) {
  throw new Error(`Entry must be 1-180 non-whitespace characters; got ${characterCount}.`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("Entry must stay on one line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
