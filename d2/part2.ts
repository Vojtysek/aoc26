const path = "input.txt";
const file = Bun.file(path);

(async () => {
  const program = await file.text();
  let distance = 6;
  let perfectOrder = "rvbgyo";
  let prev = "r";

  const sorted = program.split("").reduce(
    (acc, l) => {
      acc[l] = (acc[l] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  perfectOrder.split("").forEach((n) => {
    if (prev !== n) {
      distance += 5;
    }
    distance += ((sorted[n] ?? 0) - 1) * 6;
    prev = n;
  });
  console.log(distance);
})();
