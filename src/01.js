import Utils from "./utils.js";

class AOC {
  part1 = async (inputFile) => {
    const inputData = await Utils.getInputData(inputFile);
    const dataRows = Utils.getDataRows(inputData);

    // 1. Contiamo le occorrenze di ogni numero usando una Map
    const counts = Utils.countFrequencies(dataRows);

    // 2. Ordiniamo per frequenza decrescente e prendiamo i primi 3
    const top3 = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    console.log("Part 1 - Top 3 (numero => occorrenze):", top3);
    let result = top3[0][0] * top3[1][0] * top3[2][0];
    return result;
  };

  part2 = async (inputFile) => {
    const inputData = await Utils.getInputData(inputFile);
    const dataRows = Utils.getDataRows(inputData);

    // 1. Contiamo le occorrenze di ogni numero usando una Map
    const counts = Utils.countFrequencies(dataRows);

    // 2. Ordiniamo per frequenza decrescente e prendiamo gli ultimi 3
    const bottom3 = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(-3);

    console.log("Part 2 - bottom 3 (numero => occorrenze):", bottom3);
    let result = bottom3[0][0] * bottom3[1][0] * bottom3[2][0];
    return result;
  };
}

export default AOC;
