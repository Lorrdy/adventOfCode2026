import { loadFile, toNumbers } from "../helper.ts";

const test = toNumbers(loadFile("test.txt"));
const input = toNumbers(loadFile("input.txt"));

function solve1(input: number[]): number {
  return [
    ...input.reduce((map, num) => {
      map.set(num, (map.get(num) ?? 0) + 1);
      return map;
    }, new Map<number, number>()),
  ]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((product, [num]) => product * num, 1);
}

function solve2(input: number[]): number {
  return [
    ...input.reduce((map, num) => {
      map.set(num, (map.get(num) ?? 0) + 1);
      return map;
    }, new Map<number, number>()),
  ]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((product, [num]) => product * num, 1);
}

console.log("Solution 1");
console.log("Test: ", solve1(test));
console.log("Input:", solve1(input));

console.log("Solution 2");
console.log("Test: ", solve2(test));
console.log("Input:", solve2(input));
