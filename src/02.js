import Utils from "./utils.js";

class AOC {
  part1 = async (inputFile) => {
    const inputData = await Utils.getInputData(inputFile);
    const dataRows = Utils.getDataRows(inputData);

    let result = 0;
    const pattern = "roygbv";
    let startColorChar = "r";
    dataRows.forEach((row) => {
      for (const colorChar of row) {
        result += Utils.distanzaDestra(pattern, startColorChar, colorChar);
        startColorChar = colorChar;
      }
    });

    console.log("Part 1:", result);
    return result;
  };

  part2 = async (inputFile) => {
    const inputData = await Utils.getInputData(inputFile);
    const dataRows = Utils.getDataRows(inputData);

    let result = 0;

    const pattern = "roygbv";
    let startColorChar = "r";
    dataRows.forEach((row) => {
      const rearrangedRow = [...row].sort(
        (a, b) =>
          Utils.distanzaDestra(pattern, startColorChar, b) -
          Utils.distanzaDestra(pattern, startColorChar, a)
      );

      for (const colorChar of rearrangedRow) {
        result += Utils.distanzaDestra(pattern, startColorChar, colorChar);
        startColorChar = colorChar;
      }
    });

    console.log("Part 2:", result);
    return result;
  };
}

export default AOC;
