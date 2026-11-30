import { casesA } from "./cases-a";
import { casesB } from "./cases-b";
import { casesC } from "./cases-c";
import type { CaseData } from "./types";

const all: CaseData[] = [...casesA, ...casesB, ...casesC];

export function getCase(slug: string): CaseData {
  const found = all.find((c) => c.slug === slug);
  if (!found) {
    throw new Error(`Unknown case: ${slug}`);
  }
  return found;
}
