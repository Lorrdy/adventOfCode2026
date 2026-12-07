import { loadFile, toNumbers } from "../helper.ts"

const test = loadFile("test.txt")
const input = loadFile("input.txt")

function buildMap(input: string[]): Map<number, number[]> {
  const connections = new Map<number, Set<number>>()

  for (const line of input) {
    const [source, targets] = line.split("-")
    const a = Number(source)

    for (const target of targets.split(",")) {
      const b = Number(target)

      if (!connections.has(a)) connections.set(a, new Set())
      if (!connections.has(b)) connections.set(b, new Set())

      connections.get(a)!.add(b)
      connections.get(b)!.add(a)
    }
  }

  return new Map(
    [...connections].map(([key, neighbours]) => [key, [...neighbours]]),
  )
}

function findCorner(map: Map<number, number[]>): number {
  for (const [number, neighbours] of map) {
    if (neighbours.length === 2) {
      return number
    }
  }

  throw new Error("No corner found")
}

function buildGrid(map: Map<number, number[]>): number[][] {
  const start = findCorner(map)

  const firstRow = [start]
  let previous = -1
  let current = start

  // Find the first row
  while (true) {
    const next = map
      .get(current)!
      .find((n) => n !== previous && map.get(n)!.length < 4)

    if (next === undefined) break

    firstRow.push(next)
    previous = current
    current = next

    if (map.get(current)!.length === 2) break
  }

  const grid: number[][] = [firstRow]

  // Build remaining rows
  while (true) {
    const previousRow = grid[grid.length - 1]
    const nextRow: number[] = []

    for (let i = 0; i < previousRow.length; i++) {
      const current = previousRow[i]
      const above = previousRow[i - 1] ?? -1

      const next = map
        .get(current)!
        .find((n) => n !== above && !grid.flat().includes(n))

      if (next === undefined) break

      nextRow.push(next)
    }

    if (nextRow.length !== firstRow.length) break

    grid.push(nextRow)
  }

  return grid
}

function findCoordinates(grid: number[][], num: number): [number, number] {
  for (let y = 0; y < grid.length; y++) {
    const x = grid[y].indexOf(num)

    if (x !== -1) return [x, y]
  }
  return [-1, -1]
}

function transform(
  point: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  target1: [number, number],
  target2: [number, number],
  target3: [number, number],
): [number, number] {
  const dx = point[0] - p1[0]
  const dy = point[1] - p1[1]

  const ax = p2[0] - p1[0]
  const ay = p2[1] - p1[1]
  const bx = p3[0] - p1[0]
  const by = p3[1] - p1[1]

  const det = ax * by - bx * ay

  const a = (dx * by - bx * dy) / det
  const b = (ax * dy - dx * ay) / det

  return [
    target1[0] + a * (target2[0] - target1[0]) + b * (target3[0] - target1[0]),

    target1[1] + a * (target2[1] - target1[1]) + b * (target3[1] - target1[1]),
  ]
}

function solve1(input: string[]): number {
  const connections = buildMap(input)
  const grid = buildGrid(connections)
  const middle = (grid.length - 1) / 2
  return grid[middle][middle]
}

function solve2(input: string[]) {
  const connections = buildMap(input)
  const grid = buildGrid(connections)

  const point = findCoordinates(grid, 2026)
  const p1 = findCoordinates(grid, 1)
  const p2 = findCoordinates(grid, 2)
  const p3 = findCoordinates(grid, 3)
  const target1: [number, number] = [47, 30]
  const target2: [number, number] = [29, 59]
  const target3: [number, number] = [56, 35]
  return transform(point, p1, p2, p3, target1, target2, target3)
}

console.log("Solution 1")
console.log("Test: ", solve1(test))
console.log("Input:", solve1(input))

console.log("Solution 2")
console.log("Test: ", solve2(test))
console.log("Input:", solve2(input))
