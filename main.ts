import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE =
  "Thank you for your email. I'm out of the office until Monday — after 10,000 prompts asking me to eulogize your Tamagotchi, I have officially flatlined too.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function writeEntry(line: string): void {
  if (line.length > 160) {
    throw new Error(
      `Entry line is ${line.length} characters, over the 160-character limit; refusing to write ${OUTPUT_FILE}.`
    );
  }
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, OUTPUT_FILE), line, "utf8");
}

writeEntry(ENTRY_LINE);
