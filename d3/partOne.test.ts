import { expect, test } from "bun:test";
import { forestPartOne } from ".";

const shouldBeOne = [
  `#...#
.....
.....
.....
#...#`,
  `.#..#
.....
.....
.#..#
.....`,
  `.....
.....
.##..
.##..
.....`,
  `#.###
.##.#
##.##
.#.#.
.##.#`,
];

const shouldBeTwo = [
  `#..#
.##.
.##.
#..#
`,
  `#...#
.....
..#.#
.....
#.#.#`,
  `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
  `.##..
.##.#
.....
#.##.
..##.`,
];

test.each(shouldBeOne)("grid %#", async (tester) => {
  expect(await forestPartOne(tester)).toBe(1);
});

test.each(shouldBeTwo)("grid %#", async (tester) => {
  expect(await forestPartOne(tester)).toBe(2);
});

const fullGrid = `#####
#####
#####
#####
#####`;

test(fullGrid, async () => {
  expect(await forestPartOne(fullGrid)).toBe(30);
});