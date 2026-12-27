// Revised v3: "still negotiating" at 8:40 sells the stall; kettle
// debt is the closing image and title.
import { mkdirSync, writeFileSync } from "node:fs";
const CHAR_CAP = 160;
const entry =
  "Monday ate my alarm, hid my keys in yesterday's coat, and left me at 8:40 still negotiating with the kettle like it owed me money.";
function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  if (line.includes("\n")) throw new Error("entry must stay on a single line");
}
assertWithinCap(entry, CHAR_CAP);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
