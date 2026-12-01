import { checkSolve, splitLines, Result, readLines } from "@/utils";
import { readFileSync } from "node:fs";

const sample = splitLines(`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`);
checkSolve(solve(sample), [186276, 193050]);

const input = readLines("./d1.txt");
checkSolve(solve(input), [281965740, 143638748]);

function solve(input: string[]): Result {
  const counts = new Map<string, number>();
  for (const x of input) {
    counts.set(x, (counts.get(x) ?? 0) + 1);
  }

  const sorted = counts
    .entries()
    .toArray()
    .sort((a, b) => b[1] - a[1]);
  const top3 = sorted.slice(0, 3);
  const bottom3 = sorted.slice(-3);
  const ans1 = Number(top3[0][0]) * Number(top3[1][0]) * Number(top3[2][0]);
  const ans2 =
    Number(bottom3[0][0]) * Number(bottom3[1][0]) * Number(bottom3[2][0]);
  return [ans1, ans2];
}
