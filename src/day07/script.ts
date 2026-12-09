import { loadFile } from "../helper.ts"

const test = loadFile("test.txt")
const input = loadFile("input.txt")

type ParsedLine =
  | {
      name: string
      type: "at"
      x: number
      y: number
    }
  | {
      name: string
      type: "relative"
      dx: number
      dy: number
      from: string
    }
  | {
      name: string
      type: "between"
      point1: string
      point2: string
    }

function parseLine(line: string): ParsedLine {
  const regex =
    /^(\w+)\s+is\s+(?:at\s+(-?\d+),(-?\d+)|([+-]\d+),([+-]\d+)\s+from\s+(\w+)|between\s+(\w+)\s+and\s+(\w+))$/
  const match = line.match(regex)

  if (!match) {
    return { name: "Error", type: "at", x: 0, y: 0 }
  }

  const [, name, x, y, dx, dy, from, between1, between2] = match

  if (x !== undefined) {
    return { name, type: "at", x: Number(x), y: Number(y) }
  }

  if (dx !== undefined) {
    return {
      name,
      type: "relative",
      dx: Number(dx),
      dy: Number(dy),
      from,
    }
  }

  return {
    name,
    type: "between",
    point1: between1,
    point2: between2,
  }
}

function parseLines(lines: string[]): Map<string, ParsedLine> {
  const result = new Map<string, ParsedLine>()

  for (const line of lines) {
    const parsed = parseLine(line)

    if (parsed) {
      result.set(parsed.name, parsed)
    }
  }

  return result
}

function getImportantCoords(
  lines: Map<string, ParsedLine>,
  target: string,
): string[] {
  const importantCoords: string[] = [target]
  const alreadyChecked: string[] = []

  let moreMissing = true
  while (moreMissing) {
    moreMissing = false
    for (const position of importantCoords) {
      if (!alreadyChecked.includes(position)) {
        const positionData = lines.get(position)
        if (positionData === undefined) {
          continue
        }
        switch (positionData.type) {
          case "at":
            break
          case "relative":
            if (!importantCoords.includes(positionData.from)) {
              importantCoords.push(positionData.from)
            }
            break
          case "between":
            if (!importantCoords.includes(positionData.point1)) {
              importantCoords.push(positionData.point1)
            }
            if (!importantCoords.includes(positionData.point2)) {
              importantCoords.push(positionData.point2)
            }
            break
        }
        alreadyChecked.push(position)
        moreMissing = true
      }
    }
  }

  importantCoords.reverse()
  return importantCoords
}

function solveCoordinates(input: string[], target: string) {
  const parsedLines = parseLines(input)
  const importantCoords = getImportantCoords(parsedLines, target)
  const knownCoords: Map<string, [number, number]> = new Map()

  console.log(importantCoords)
  console.log(
    parsedLines.get("HPNC"),
    parsedLines.get("DNNBJ"),
    parsedLines.get("X"),
  )

  for (const position of importantCoords) {
    const positionData = parsedLines.get(position)
    if (positionData === undefined) {
      continue
    }
    let positionCoords: [number, number] = [0, 0]
    switch (positionData.type) {
      case "at":
        positionCoords = [positionData.x, positionData.y]
        break
      case "relative":
        const fromPosition = knownCoords.get(positionData.from) as [
          number,
          number,
        ]
        if (fromPosition === undefined) {
          console.log(positionData.name, positionData.type)
        }
        positionCoords = [
          positionData.dx + fromPosition[0],
          positionData.dy + fromPosition[1],
        ]
        break
      case "between":
        const point1Position = knownCoords.get(positionData.point1) as [
          number,
          number,
        ]
        const point2Position = knownCoords.get(positionData.point2) as [
          number,
          number,
        ]
        positionCoords = [
          (point1Position[0] + point2Position[0]) / 2,
          (point1Position[1] + point2Position[1]) / 2,
        ]
        break
    }
    knownCoords.set(positionData.name, positionCoords)
  }

  return knownCoords
}

function solve1(input: string[]): [number, number] {
  const target = "SHOVEL"
  const result = solveCoordinates(input, target)
  return result.get(target) as [number, number]
}

function solve2(input: string[]): number {
  return 0
}

console.log("Solution 1")
console.log("Test: ", solve1(test))
console.log("Input:", solve1(input))

console.log("Solution 2")
console.log("Test: ", solve2(test))
console.log("Input:", solve2(input))
