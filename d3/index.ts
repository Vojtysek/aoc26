const path = "input.txt";

export const forestPartOne = async (input: string | Bun.BunFile) => {
  const ctx = typeof input === "string" ? input : await input.text();
  const map: string[][] = [];
  let counter = 0;

  ctx.split("\n").forEach((line) => {
    const row: string[] = [];
    line.split("").forEach((letter, y) => {
      row[y] = letter;
    });
    map.push(row);
  });

  const maxW = map[0]!.length;
  const maxH = map.length;

  map.forEach((row, i) => {
    row.forEach((letter, y) => {
      if (letter === "#") {
        let gap = 1;
        while (gap < maxW && gap < maxH) {
          if (row[y + gap] === "#") {
            if (map[i + gap]?.[y] === "#" && map[i + gap]?.[y + gap] === "#") {
              counter++;
              gap++;
            } else {
              gap++;
            }
          } else {
            gap++;
          }
        }
      }
    });
  });

  return counter;
};

export const forestPartTwo = async (input: string | Bun.BunFile) => {
  const ctx = typeof input === "string" ? input : await input.text();
  const map: string[][] = [];
  let counter = 0;

  ctx.split("\n").forEach((line) => {
    const row: string[] = [];
    line.split("").forEach((letter, y) => {
      row[y] = letter;
    });
    map.push(row);
  });

  const maxW = map[0]!.length;
  const maxH = map.length;

  const isTree = (input: string | undefined): boolean => input === "#";
  let tilted = 0;

  map.forEach((row, i) => {
    row.forEach((letter, y) => {
      if (letter === "#") {
        let gap = 1;
        while (gap < maxW && gap < maxH) {
          if (isTree(row[y + gap]!)) {
            if (isTree(map[i + gap]?.[y]) && isTree(map[i + gap]?.[y + gap])) {
              counter++;
              gap++;
            } else {
              gap++;
            }
          } else {
            gap++;
          }
        }

        map.forEach((xrow, xi) => {
          xrow.forEach((_, xy) => {
            if (i != xi && y != xy && map[xi]?.[xy] === "#") {
              const dx = xi - i;
              const dy = xy - y;
              if (
                map[i + dy]?.[y - dx] === "#" &&
                map[xi + dy]?.[xy - dx] === "#"
              ) {
                tilted++;
              }
            }
          });
        });
      }
    });
  });

  return counter + tilted / 4;
};

console.log(await forestPartOne(Bun.file(path)));
console.log(await forestPartTwo(Bun.file(path)));
