import { loadFile, toNumbers } from "../helper.ts";

const test = toNumbers(loadFile("test.txt"));
const input = toNumbers(loadFile("input.txt"));

function solve1(input: number[]): number {
  return input[0];
}

function solve2(input: number[]): number {
  return input[0];
}

console.log("Solution 1");
console.log("Test: ", solve1(test));
console.log("Input:", solve1(input));

console.log("Solution 2");
console.log("Test: ", solve2(test));
console.log("Input:", solve2(input));
