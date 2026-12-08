const path = "input.txt";

export const printerPartOne = async (input: string | Bun.BunFile) => {
  let shortest = 1;

  const ctx = typeof input === "string" ? input : await input.text();
  const l = ctx.length;

  const letters = ctx.split("");
  for (let i = 1; i <= l; i++) {
    let known: string[][] = Array.from({ length: i }, () => []);
    console.log(known);
    letters.forEach((lt, y) => {
    });
  }

  return shortest;
};

console.log(await printerPartOne("?r??r"));

/* 

v?o -> vro -> vro
?rv -> vr -> vrv
?v??o -> vo -> ovovo
?r??r -> r -> rrrrr

*/
