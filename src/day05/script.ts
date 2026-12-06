import { loadFile, toNumbers } from "../helper.ts"

const test = loadFile("test.txt")[0]
const input = loadFile("input.txt")[0]

function appendNumber(input: string, number: number) {
  if (input === "0") return number.toString()
  return input + number.toString()
}

function multipliesNumber(input: string, number: number) {
  return (parseInt(input, 10) * number).toString()
}

function divideNumber(input: string, number: number) {
  return Math.floor(parseInt(input, 10) / number).toString()
}

function replaceNumber(input: string, a: string, b: string) {
  return input.replace(new RegExp(a, "g"), b)
}

function convertToOctal(input: string) {
  return parseInt(input, 10).toString(8)
}

function removeLast(input: string) {
  if (input.length === 1) return "0"
  return input.substring(0, input.length - 1)
}

function convertButtonToFunction(input: string, button: string): string {
  let match: RegExpMatchArray | null

  if ((match = button.match(/^\[(\d+)]$/))) {
    return appendNumber(input, Number(match[1]))
  }

  if ((match = button.match(/^\[\*(\d+)]$/))) {
    return multipliesNumber(input, Number(match[1]))
  }

  if ((match = button.match(/^\[\/(\d+)]$/))) {
    return divideNumber(input, Number(match[1]))
  }

  if ((match = button.match(/^\[(\d+)->(\d+)]$/))) {
    return replaceNumber(input, match[1], match[2])
  }

  if (button === "[oct]") {
    return convertToOctal(input)
  }

  if (button === "[bksp]") {
    return removeLast(input)
  }
  return "0"
}

function solve1(input: string): number {
  const buttons = input.split(" ")
  const results = new Set<number>()

  for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
      for (let k = 0; k < buttons.length; k++) {
        let number = "0"

        number = convertButtonToFunction(number, buttons[i])
        results.add(Number(number))
        number = convertButtonToFunction(number, buttons[j])
        results.add(Number(number))
        number = convertButtonToFunction(number, buttons[k])
        results.add(Number(number))
      }
    }
  }
  return [...results].reduce((sum, number) => sum + number, 0)
}

function solve2(input: string): number {
  const buttons = input.split(" ")
  const results = new Set<string>()
  const checked = new Set<string>()

  results.add("0")
  let foundNewOne = true

  while (foundNewOne) {
    foundNewOne = false
    for (const number of results) {
      if (!checked.has(number)) {
        for (let i = 0; i < buttons.length; i++) {
          const newNumber = convertButtonToFunction(number, buttons[i])

          if (newNumber.length < 5 && !results.has(newNumber)) {
            results.add(newNumber)
            foundNewOne = true
          }
        }
        checked.add(number)
      }
    }
  }

  return [...results].reduce((sum, number) => sum + parseInt(number, 10), 0)
}

console.log("Solution 1")
console.log("Test: ", solve1(test))
console.log("Input:", solve1(input))

console.log("Solution 2")
console.log("Test: ", solve2(test))
console.log("Input:", solve2(input))
