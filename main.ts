import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { renderPlaybook } from "./src/playbook.ts";
import { assertValidEntry } from "./src/contract.ts";

const playbook = renderPlaybook();
const report = assertValidEntry(playbook);
const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), playbook, "utf8");

console.log(`wrote entry.txt (${report.characters} characters, ${report.bytes} bytes)`);
