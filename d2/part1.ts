const path = "input.txt";
const file = Bun.file(path);

(async () => {
  const ctx = await file.text();
  const pattern = "roygbv";
  let prev = "r";
  let distance = 0;

  ctx.split("").forEach((p) => {
    let dist = pattern.split("").indexOf(p) - pattern.split("").indexOf(prev);
    distance += dist > 0 ? dist : 6 - Math.abs(dist);
    prev = p;
  });

  console.log(distance);
})();
