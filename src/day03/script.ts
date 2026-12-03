import { loadFile, toNumbers } from "../helper.ts";

const test = loadFile("test.txt");
const input = loadFile("input.txt");

function isPositionTree(input: string[], x: number, y: number): Boolean {
  if (!isInsideBorders(input, x, y)) {
    return false;
  }
  return input[y].charAt(x) === "#";
}

function checkLowerCorners(
  input: string[],
  x: number,
  y: number,
  size: number,
) {
  if (!isInsideBorders(input, x + size, y + size)) {
    return false;
  }
  return (
    isPositionTree(input, x, y + size) &&
    isPositionTree(input, x + size, y + size)
  );
}

function isInsideBorders(input: string[], x: number, y: number) {
  return y >= 0 && y < input.length && x >= 0 && x < input[y].length;
}

function solve1(input: string[]): number {
  let sum = 0;

  for (let y = 0; y <= input.length; y++) {
    for (let x = 0; x < input.length; x++) {
      if (isPositionTree(input, x, y)) {
        for (let width = 1; x + width < input.length; width++) {
          if (isPositionTree(input, x + width, y)) {
            if (checkLowerCorners(input, x, y, width)) {
              sum++;
            }
          }
        }
      }
    }
  }

  return sum;
}

function solve2(input: string[]): number {
  return 0;
}

console.log("Solution 1");
console.log("Test: ", solve1(test));
console.log("Input:", solve1(input));

console.log("Solution 2");
console.log("Test: ", solve2(test));
console.log("Input:", solve2(input));
