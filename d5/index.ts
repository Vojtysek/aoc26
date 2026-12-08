const path = "input.txt";

export const microPartOne = async (input: string | Bun.BunFile) => {
  let ctx = typeof input === "string" ? input : await input.text();
  ctx = ctx
    .split(/[.[\]]/)
    .filter((n) => n)
    .join("");
  let sum = 0;
  const results: number[] = [];

  const possibleCombinations = function () {
    const variations: string[] = ctx.split(" ");
    let holdingArr: string[][] = [];
    const recursive = function (singleSolution: string[]) {
      if (singleSolution.length > 0) {
        holdingArr.push(singleSolution);
        if (singleSolution.length > 1) {
          if (singleSolution.length > 2) {
            return;
          }
        }
      }
      for (let i = 0; i < variations.length; i++) {
        recursive(singleSolution.concat([variations[i]!]));
      }
    };
    recursive([]);
    return holdingArr;
  };

  const variations = possibleCombinations();

  variations.forEach((commands) => {
    let lineOut = 0;
    commands.forEach((cmd) => {
      if (cmd === "oct") {
        lineOut = Number(lineOut.toString(8));
      } else if (cmd === "bksp") {
        lineOut = Number(
          lineOut.toString().slice(0, lineOut.toString().length - 1),
        );
      } else if (cmd.includes("/")) {
        lineOut = Math.floor(lineOut / Number(cmd.slice(1)));
      } else if (cmd.includes("*")) {
        lineOut *= Number(cmd.slice(1));
      } else if (cmd.includes("->")) {
        lineOut = Number(
          lineOut
            .toString()
            .replaceAll(cmd.split("->")[0]!, cmd.split("->")[1]!),
        );
      } else {
        if (lineOut === 0) {
          lineOut = Number(cmd);
        } else {
          lineOut = Number(lineOut.toString() + cmd);
        }
      }
    });
    if (lineOut > 0 && !results.includes(lineOut)) {
      results.push(lineOut);
      sum += lineOut;
    }
  });

  console.log(sum);

  return sum;
};

export const microPartTwo = async (input: string | Bun.BunFile) => {
  const MAX_SIZE = 9999;
  let ctx = typeof input === "string" ? input : await input.text();
  ctx = ctx
    .split(/[.[\]]/)
    .filter((n) => n)
    .join("");
  let sum = 0;

  const known: number[] = [0];
  const toVisit: number[] = [0];

  const recur = (num: number) => {
    let res = 0;
    ctx.split(" ").forEach((cmd) => {
      if (cmd === "oct") {
        res = Number(num.toString(8));
      } else if (cmd === "bksp") {
        res = Number(num.toString().slice(0, num.toString().length - 1));
      } else if (cmd.includes("/")) {
        res = Math.floor(num / Number(cmd.slice(1)));
      } else if (cmd.includes("*")) {
        res = num * Number(cmd.slice(1));
      } else if (cmd.includes("->")) {
        res = Number(
          num.toString().replaceAll(cmd.split("->")[0]!, cmd.split("->")[1]!),
        );
      } else {
        res = Number(num.toString() + cmd);
      }

      toVisit.splice(toVisit.indexOf(num), 1);
      if (!toVisit.includes(res) && !known.includes(res) && res <= MAX_SIZE) {
        toVisit.push(res);
        known.push(res);
        toVisit.forEach((n) => recur(n));
      }
    });
  };

  while (toVisit.length > 0) {
    recur(0);
    known.forEach((n) => (sum += n));
  }

  console.log(sum);

  return sum;
};

microPartTwo(await Bun.file(path));
