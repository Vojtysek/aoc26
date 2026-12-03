import { expect, test } from "bun:test";
import { forestPartTwo } from ".";

const shouldBeOne = [
  `#...#
.....
.....
.....
#...#`,
  `.#...
....#
.....
#....
...#.`,
  `..#..
.....
#...#
.....
..#..`,
  `....#..
.......
#......
.......
......#
.......
..#....`,
];

const shouldBeSix = [
  `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
  `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`,
];

test.each(shouldBeOne)("grid %#", async (tester) => {
  expect(await forestPartTwo(tester)).toBe(1);
});

test.each(shouldBeSix)("grid %#", async (tester) => {
  expect(await forestPartTwo(tester)).toBe(6);
});

const shouldBeFive = `#.###
.##.#
##.##
.#.#.
.##.#
`;

test(shouldBeFive, async () => {
  expect(await forestPartTwo(shouldBeFive)).toBe(5);
});

const shouldBe196 = `#######
#######
#######
#######
#######
#######
#######`;

test(shouldBe196, async () => {
  expect(await forestPartTwo(shouldBe196)).toBe(196);
});

