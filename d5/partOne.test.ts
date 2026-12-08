import { expect, test } from "bun:test";
import { microPartOne } from ".";

const input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

const output = 4268;

test(input, async () => {
  expect(await microPartOne(input)).toBe(output);
});
