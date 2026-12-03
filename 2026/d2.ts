import { checkSolve, readLines, Result } from "@/utils";

const way = "roygbv";
const path = way.repeat(1000);

checkSolve(solve("obbvb"), [16, null]);
checkSolve(solve("roygbv"), [11, null]);
checkSolve(solve("vbgyor"), [30, null]);
checkSolve(solve("vvvvvv"), [35, null]);

const input = readLines("./d2.txt");
checkSolve(solve(input[0]), [3485, null]);

function solve(program: string): Result {
  let ctr = 0;
  for (const c of program) {
    ctr++;
    while (path[ctr] !== c) ctr++;
  }

  return [ctr, null];
}
