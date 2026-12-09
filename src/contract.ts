export type ContractReport = {
  characters: number;
  bytes: number;
  problems: string[];
};

const REQUIRED_MARKERS = [
  "Meta Ad Library",
  "Buyer/pain",
  "offer page",
  "Script",
  "$250",
  "$500",
  "H66",
  "$0 spent",
] as const;

export function inspectEntry(text: string): ContractReport {
  const characters = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  const problems: string[] = [];

  if (characters < 1 || characters > 1000) {
    problems.push(`entry.txt must contain 1 to 1000 characters, got ${characters}`);
  }

  if (text.trim().length === 0) {
    problems.push("entry.txt must not be only whitespace");
  }

  for (const marker of REQUIRED_MARKERS) {
    if (!text.includes(marker)) {
      problems.push(`missing required specificity marker: ${marker}`);
    }
  }

  return { characters, bytes, problems };
}

export function assertValidEntry(text: string): ContractReport {
  const report = inspectEntry(text);
  if (report.problems.length > 0) {
    throw new Error(report.problems.join("\n"));
  }
  return report;
}
