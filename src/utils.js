import fsp from "node:fs/promises";

class Utils {
  static getInputData = async (inputFile) => {
    return fsp.readFile(inputFile, "utf8");
  };

  static getDataRows = (inputData, { trimEmptyEnd = true } = {}) => {
    const normalized = trimEmptyEnd ? inputData.replace(/\r?\n$/, "") : inputData;
    if (normalized === "") {
      return [];
    }
    return normalized.split(/\r?\n/);
  };

  static compareNumbersAsc = (a, b) => a - b;

  static compareNumbersDesc = (a, b) => b - a;

  static rangeInit = (firstElement, lastElement, step = 1) => {
    const safeStep = step || 1;
    const rangeArray = [];
    for (let v = firstElement; v <= lastElement; v += safeStep) {
      rangeArray.push(v);
    }
    return rangeArray;
  };

  static initMap = (min, max, defaultVal = ".") => {
    const myMap = [];
    for (let y = min.y; y <= max.y; y++) {
      myMap[y] = [];
      for (let x = min.x; x <= max.x; x++) {
        myMap[y][x] = defaultVal;
      }
    }
    return myMap;
  };

  static printMapOnFile = async (myMap, filename = "map.txt") => {
    const content = myMap.map((row) => row.join(" ")).join("\n");
    await fsp.writeFile(filename, content, { flag: "w" });
  };

  static deepCopyObj = (obj) => structuredClone(obj);

  static printComplexObject = (obj) => {
    console.dir(obj, { depth: null });
  };

  static countCharacterOccurrences = (myString, char) => {
    if (!char) return 0;
    const escaped = char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matches = myString.match(new RegExp(escaped, "g"));
    return matches ? matches.length : 0;
  };

  static countValueOccurrences = (containerArray, value) => {
    return containerArray.reduce(
      (counter, elem) => (elem === value ? counter + 1 : counter),
      0
    );
  };

  static mcd = (a, b) => {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x;
  };

  static mcm = (a, b) => {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / Utils.mcd(a, b);
  };

  static mcmArray = (myArray) => {
    if (myArray.length === 0) return 0;
    return myArray.reduce((acc, val) => Utils.mcm(acc, val));
  };

  static areArraysEqual = (arr1, arr2) => {
    if (arr1.length !== arr2.length) {
      return false;
    }
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) {
        return false;
      }
    }
    return true;
  };

  static countFrequencies = (myArray) => {
    const counts = new Map();
    for (const value of myArray) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return counts;
  };

  static distanzaDestra = (pattern, fromChar, toChar) => {
    const from = pattern.indexOf(fromChar);
    const to = pattern.indexOf(toChar);
    const n = pattern.length;

    return ((to - from + n) % n) || n;
  };
}

export default Utils;
