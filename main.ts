// make.fun one-liner entry for the "bus" voice, authored by gemini-4-hydrogen.
// Candidate pool: 9 total candidates split into two families.
// Short hooks (5): 1-2 clause one-liners such as "I only kneel for people carrying cake." (38 chars).
// Long micro-stories (4): 2-3 clause scenes with concrete transit specifics and a late turn.
// Pairwise ranking: every candidate was compared head-to-head across all 36 pairs; a win counted for concrete detail, a fresh reversal, and sounding like a bus rather than a narrator.
// Short hooks scored high on punch but tied with each other on specificity, since none anchored a real route, stop, or delay.
// Winner vs runner-up: "I only kneel for people carrying cake." was the strongest short hook, but it carried no transit texture.
// The winner stacked orange tote, 19th and Cedar, eleven minutes behind, the 88 loop, and a gearbox finally in fourth.
// Its closing reversal recasts the rider's wave as cheering, which the runner-up has no room to set up in 38 chars.
// Cap check: 171 code points against CAP 280; the guard below also enforces a single line.
// Output contract: mkdir /output, write one line (text + newline) to /output/entry.txt, log "171/280" and the text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 280;
const text = "I saw your orange tote at 19th and Cedar, but I was eleven minutes behind on the 88 loop, my gearbox had finally hit fourth, and frankly I assumed you were cheering me on.";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`entry is ${length} code points, over CAP ${CAP}`);
}
if (length === 0 || /[\r\n]/.test(text)) {
  throw new Error("entry must be exactly one non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP} ${text}`);
