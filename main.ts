import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My Wi-Fi has a heckler's timing: five bars, green light, then drops to 'Connected, no internet' right as I unmute to sound competent.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
