import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createDay } from "../scripts/new-day.js";

test("createDay creates day source and input files and does not overwrite existing ones", async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "aoc-new-day-"));
  try {
    await fs.mkdir(path.join(tmpDir, "src"), { recursive: true });
    await fs.mkdir(path.join(tmpDir, "input"), { recursive: true });
    await fs.writeFile(
      path.join(tmpDir, "src", "00_template.js"),
      "// TODO: implementa la logica della Parte 1\n",
      "utf8"
    );

    const first = await createDay("2", tmpDir);
    assert.equal(first.day, "02");
    assert.deepEqual(first.created, ["src/02.js", "input/02.txt", "input/02_test.txt"]);
    assert.deepEqual(first.skipped, []);

    const generated = await fs.readFile(path.join(tmpDir, "src", "02.js"), "utf8");
    assert.match(generated, /Giorno 02 - Parte 1/);

    const second = await createDay("02", tmpDir);
    assert.deepEqual(second.created, []);
    assert.deepEqual(second.skipped, ["src/02.js", "input/02.txt", "input/02_test.txt"]);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test("createDay rejects invalid day numbers", async () => {
  await assert.rejects(() => createDay("0"), /tra 1 e 25/);
  await assert.rejects(() => createDay("26"), /tra 1 e 25/);
  await assert.rejects(() => createDay("abc"), /tra 1 e 25/);
  await assert.rejects(() => createDay(undefined), /tra 1 e 25/);
});
