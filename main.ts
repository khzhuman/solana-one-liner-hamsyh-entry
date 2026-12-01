import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH = "Sending money on Solana costs less than the text message telling your friend it arrived.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (PITCH.length < 1 || PITCH.length > 200 || PITCH.includes("\n")) {
  throw new Error("pitch must be a single line of 1-200 characters");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");
