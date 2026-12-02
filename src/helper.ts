import { readFileSync } from "node:fs";

export function loadFile(path: string): string[] {
  return readFileSync(path, "utf-8").split(/\r?\n/);
}

export function toNumbers(arr: string[]): number[] {
  return arr.map(Number);
}
