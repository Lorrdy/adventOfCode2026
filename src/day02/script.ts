import { loadFile } from "../helper.ts";

const test = loadFile("test.txt")[0];
const input = loadFile("input.txt")[0];

const pattern = "roygbv";

function getDistance(a: string, b: string): number {
  if (a === b) return pattern.length;
  const indexA = pattern.indexOf(a);
  const indexB = pattern.indexOf(b);

  if (indexB > indexA) {
    return indexA - indexB + pattern.length;
  }
  return indexA - indexB;
}

function solve1(input: string): number {
  let sum = 0;
  let lastChar = pattern.charAt(0);
  for (let char of input[0]) {
    const distance = getDistance(char, lastChar);
    sum += distance;
    lastChar = char;
  }
  return sum;
}

function solve2(input: string): number {
  const counts = new Map<string, number>();

  for (const char of input) {
    counts.set(char, (counts.get(char) ?? 0) + 1);
  }

  //Starting with 'r' because it's already there
  let backwardsPattern = pattern.charAt(0);
  for (let i = pattern.length; i > 0; i--) {
    backwardsPattern += pattern.charAt(i);
  }

  let sum = 0;
  let lastChar = pattern.charAt(0);
  for (let char of backwardsPattern) {
    if (counts.has(char)) {
      const amount = counts.get(char) ?? 1;
      sum += (amount - 1) * pattern.length + getDistance(char, lastChar);
      lastChar = char;
    }
  }

  return sum;
}

console.log("Solution 1");
console.log("Test: ", solve1(test));
console.log("Input:", solve1(input));

console.log("Solution 2");
console.log("Test: ", solve2("rybryb"));
console.log("Input:", solve2(input));
