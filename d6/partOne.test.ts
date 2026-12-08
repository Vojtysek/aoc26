import { expect, test } from "bun:test";
import { lightsPartOne } from ".";

const input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

test(input, async () => {
  expect(await lightsPartOne(input)).toBe(6);
});

const layered = `1-2,3,4,5
2-10,11,12
3-13,14,15
4-16,17,18
5-19,20,21`;

test(layered, async () => {
  expect(await lightsPartOne(layered)).toBe(1);
});
