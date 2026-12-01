import Utils from "./utils.js";

class AOC {
  part1 = async (inputFile) => {
    const inputData = await Utils.getInputData(inputFile);
    const dataRows = Utils.getDataRows(inputData);

    let result = 0;

    dataRows.forEach((row) => {
      // TODO: implementa la logica della Parte 1
    });

    console.log("Part 1:", result);
    return result;
  };

  part2 = async (inputFile) => {
    const inputData = await Utils.getInputData(inputFile);
    const dataRows = Utils.getDataRows(inputData);

    let result = 0;

    dataRows.forEach((row) => {
      // TODO: implementa la logica della Parte 2
    });

    console.log("Part 2:", result);
    return result;
  };
}

export default AOC;
