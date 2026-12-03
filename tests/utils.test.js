import test from "node:test";
import assert from "node:assert/strict";
import Utils from "../src/utils.js";

test("getDataRows splits Unix and Windows line endings and trims trailing newline", () => {
  assert.deepEqual(Utils.getDataRows("a\nb\nc\n"), ["a", "b", "c"]);
  assert.deepEqual(Utils.getDataRows("a\r\nb\r\n"), ["a", "b"]);
  assert.deepEqual(Utils.getDataRows(""), []);
});

test("compareNumbersAsc and compareNumbersDesc sort correctly", () => {
  assert.deepEqual([3, 1, 2].sort(Utils.compareNumbersAsc), [1, 2, 3]);
  assert.deepEqual([3, 1, 2].sort(Utils.compareNumbersDesc), [3, 2, 1]);
});

test("rangeInit generates expected ranges", () => {
  assert.deepEqual(Utils.rangeInit(1, 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(Utils.rangeInit(0, 6, 2), [0, 2, 4, 6]);
});

test("countCharacterOccurrences handles normal and regex-special characters", () => {
  assert.equal(Utils.countCharacterOccurrences("a.b.c.", "."), 3);
  assert.equal(Utils.countCharacterOccurrences("abc", ""), 0);
});

test("mcd, mcm, mcmArray handle standard and edge cases", () => {
  assert.equal(Utils.mcd(12, 18), 6);
  assert.equal(Utils.mcm(4, 6), 12);
  assert.equal(Utils.mcm(0, 5), 0);
  assert.equal(Utils.mcmArray([4, 6, 8]), 24);
  assert.equal(Utils.mcmArray([]), 0);
});

test("getInputData rejects when file does not exist", async () => {
  await assert.rejects(() => Utils.getInputData("input/non_existent_file.txt"), {
    code: "ENOENT",
  });
});

test("countFrequencies counts occurrences and handles empty arrays", () => {
  const result = Utils.countFrequencies(["57", "43", "57", "76", "57"]);
  assert.deepEqual([...result.entries()], [
    ["57", 3],
    ["43", 1],
    ["76", 1],
  ]);

  const empty = Utils.countFrequencies([]);
  assert.equal(empty.size, 0);
});

test("distanzaDestra computes forward and wrap-around circular distances", () => {
  const pattern = "roygbv";
  assert.equal(Utils.distanzaDestra(pattern, "r", "o"), 1);
  assert.equal(Utils.distanzaDestra(pattern, "v", "r"), 1);
  assert.equal(Utils.distanzaDestra(pattern, "y", "r"), 4);
  assert.equal(Utils.distanzaDestra(pattern, "r", "b"), 4);
});

test("distanzaDestra returns full pattern length when start and end match", () => {
  assert.equal(Utils.distanzaDestra("roygbv", "r", "r"), 6);
  assert.equal(Utils.distanzaDestra("roygbv", "b", "b"), 6);
  assert.equal(Utils.distanzaDestra("abc", "a", "a"), 3);
});
