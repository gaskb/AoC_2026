import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const dayArg = args.find((arg) => !arg.startsWith("-")) ?? "01";
const day = dayArg.padStart(2, "0");
const isTest = args.includes("--test") || args.includes("-t");

async function startAoc() {
  const modulePath = `./${day}.js`;
  const { default: AOC } = await import(modulePath);

  const aoc = new AOC();
  const suffix = isTest ? "_test" : "";
  const inputFile = path.join(ROOT_DIR, "input", `${day}${suffix}.txt`);

  console.log(`=== Advent of Code - Day ${day}${isTest ? " (TEST)" : ""} ===`);
  console.log(`Input: ${path.relative(ROOT_DIR, inputFile)}\n`);

  console.time("Part 1 time");
  let result1 = await aoc.part1(inputFile);
  console.timeEnd("Part 1 time");
  console.log("result 1 = " + result1);

  console.log("");

  console.time("Part 2 time");
  let result2 = await aoc.part2(inputFile);
  console.timeEnd("Part 2 time");
  console.log("result 2 = " + result2);
}

startAoc().catch((err) => {
  console.error("Errore durante l'esecuzione:", err.message);
  process.exitCode = 1;
});
