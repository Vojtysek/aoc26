const path = "d1.txt";
const file = Bun.file(path);

(async () => {
  const ctx = await file.text();

  const map = new Map();

  ctx.split("\n").forEach((row) => {
    if (map.get(row)) {
      map.get(row).val++;
    } else {
      map.set(row, { val: 1 });
    }
  });

  const sorted = [
    ...new Map([...map.entries()].sort((a, b) => b[1].val - a[1].val)),
  ];

  console.log(sorted[0]?.[0] * sorted[1]?.[0] * sorted[2]?.[0]);
  console.log(sorted.at(-1)?.[0] * sorted.at(-2)?.[0] * sorted.at(-3)?.[0]);
})();
