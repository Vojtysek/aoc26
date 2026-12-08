import { expect, test } from "bun:test";
import { printerPartOne } from ".";

const tests = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

const outputs = [3, 2, 5, 4, 1, 1];

tests.split("\n").forEach((n, i) => {
  test(n, async () => {
    expect(await printerPartOne(n)).toBe(outputs[i]!);
  });
});
