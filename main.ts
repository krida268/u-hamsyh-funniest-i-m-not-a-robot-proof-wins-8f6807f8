import { mkdirSync, writeFileSync } from "node:fs";
const proofLine = "No robot needs 11 minutes to send a 9-word text, but I reread mine 14 times for tone before hitting send.";
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, proofLine);
