import { loadFile, toNumbers } from "../helper.ts"

const test = loadFile("test.txt")
const input = loadFile("input.txt")

function generatePassword(seed: string, minLength: number): string {
  const chunks = [seed]
  let length = seed.length
  let n = 0

  while (length < minLength) {
    const source = chunks.join("")
    const addString = source.substring(n, 1 + n * 2)

    const reversed = [...addString].reverse().join("")
    chunks.push(reversed)
    length += reversed.length
    n++
  }

  return chunks.join("")
}

function solve1(input: string[]): string {
  const seed = input[0].split(" ")[1]
  const start = parseInt(input[1].split(" ")[2], 10)
  const length = parseInt(input[2].split(" ")[2], 10)

  return generatePassword(seed, start + length).substring(
    start - 1,
    start + length - 1,
  )
}

function solve2(input: string[]): string {
  return input[0]
}

console.log("Solution 1")
console.log("Test: ", solve1(test))
console.log("Input:", solve1(input))

console.log("Solution 2")
console.log("Test: ", solve2(test))
console.log("Input:", solve2(input))
