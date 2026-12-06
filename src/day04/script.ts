import { loadFile } from "../helper.ts"

const test = loadFile("test.txt")
const input = loadFile("input.txt")

function checkBarcode(code: string) {
  for (let i = 1; i <= code.length; i++) {
    const pattern = new Array(i).fill("?")

    let valid = true

    for (let j = 0; j < code.length; j++) {
      const char = code[j]

      if (char === "?") continue

      const patternIndex = j % i

      if (pattern[patternIndex] === "?") {
        pattern[patternIndex] = char
      } else if (pattern[patternIndex] !== char) {
        valid = false
        break
      }
    }

    if (valid) {
      return i
    }
  }
  return code.length
}

function solve1(input: string[]): number {
  let sum = 0
  for (let i = 0; i < input.length; i++) {
    sum += checkBarcode(input[i])
  }
  return sum
}

function solve2(input: string[]): number {
  const code = input.join("")
  return checkBarcode(code)
}

console.log("Solution 1")
console.log("Test: ", solve1(test))
console.log("Input:", solve1(input))

console.log("Solution 2")
console.log("Test: ", solve2(test))
console.log("Input:", solve2(input))
