const path = "input.txt";

export const lightsPartOne = async (input: string | Bun.BunFile) => {
  let ctx = typeof input === "string" ? input : await input.text();

  let map = new Map<number, Set<number>>();
  const link = (a: number, b: number) => {
    if (!map.has(a)) map.set(a, new Set());
    map.get(a)!.add(b);
  };

  ctx
    .trim()
    .split("\n")
    .forEach((line) => {
      const [left, right] = line.trim().split("-");

      right?.split(",").forEach((n) => {
        link(Number(left), Number(n));
        link(Number(n), Number(left));
      });
    });

  while (map.size > 1) {
    [...map]
      .filter(([, v]) => v.size < 4)
      .map(([k]) => k)
      .forEach((key) => {
        const dyingnodeSet = map.get(key);
        dyingnodeSet?.forEach((n) => {
          map.get(n)?.delete(key);
        });
        map.delete(key);
      });
  }

  return Array.from(map.keys())[0];
};

export const lightsPartTwo = async (input: string | Bun.BunFile) => {
  let ctx = typeof input === "string" ? input : await input.text();

  let map = new Map<number, Set<number>>();
  const link = (a: number, b: number) => {
    if (!map.has(a)) map.set(a, new Set());
    map.get(a)!.add(b);
  };

  ctx
    .trim()
    .split("\n")
    .forEach((line) => {
      const [left, right] = line.trim().split("-");

      right?.split(",").forEach((n) => {
        link(Number(left), Number(n));
        link(Number(n), Number(left));
      });
    });

  /* Start from 1072 in the middle */

  const coords: number[][] = Array.from(Array(41), () => new Array(41).fill(0));
  const positions: any[][] = Array.from(Array(41), () => new Array(41).fill(0));

  coords[20]![20] = 1072;
  positions[20]![20] = map.get(1072);

  const visited: number[] = [1072];
  const recursive = (num: number) => {
    map
      .get(num)!
      .values()
      .forEach((n) => {
        if (visited.includes(n)) return;
        visited.push(n);

        return recursive(n);
      });
  };

  recursive(visited[0]!);

  return 0;
};

//console.log(await lightsPartOne(await Bun.file(path)));
console.log(await lightsPartTwo(await Bun.file(path)));
