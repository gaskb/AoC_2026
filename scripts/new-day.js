import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function createDay(dayInput, rootDir = ROOT_DIR) {
  const dayNum = Number(dayInput);
  if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 25) {
    throw new Error("Specifica un numero di giorno valido tra 1 e 25 (es. npm run new-day -- 02).");
  }

  const day = String(dayNum).padStart(2, "0");
  const templatePath = path.join(rootDir, "src", "00_template.js");
  const targetSrcPath = path.join(rootDir, "src", `${day}.js`);
  const inputPath = path.join(rootDir, "input", `${day}.txt`);
  const testInputPath = path.join(rootDir, "input", `${day}_test.txt`);

  const created = [];
  const skipped = [];

  if (await fileExists(targetSrcPath)) {
    skipped.push(path.relative(rootDir, targetSrcPath));
  } else {
    const templateContent = await fs.readFile(templatePath, "utf8");
    const customized = templateContent.replaceAll(
      "la logica della Parte",
      `la logica del Giorno ${day} - Parte`
    );
    await fs.writeFile(targetSrcPath, customized, "utf8");
    created.push(path.relative(rootDir, targetSrcPath));
  }

  for (const target of [inputPath, testInputPath]) {
    if (await fileExists(target)) {
      skipped.push(path.relative(rootDir, target));
    } else {
      await fs.writeFile(target, "", "utf8");
      created.push(path.relative(rootDir, target));
    }
  }

  return { day, created, skipped };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const dayArg = process.argv[2];
  createDay(dayArg)
    .then(({ day, created, skipped }) => {
      if (created.length > 0) {
        console.log("Creati:");
        created.forEach((f) => console.log(`  + ${f}`));
      }
      if (skipped.length > 0) {
        console.log("Già esistenti (non sovrascritti):");
        skipped.forEach((f) => console.log(`  - ${f}`));
      }
      console.log(`\nAvvia con:\n  npm start -- ${day} --test\n  npm start -- ${day}`);
    })
    .catch((err) => {
      console.error("Errore:", err.message);
      process.exitCode = 1;
    });
}
