import { expect, test } from "bun:test";
import { microPartTwo } from ".";

const input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

const output = 35332647;

test(input, async () => {
  expect(await microPartTwo(input)).toBe(output);
});
