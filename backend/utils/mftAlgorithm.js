function mftAlgorithm(memory, processes) {
  const partitionSize = 100;

  const partitions = Math.floor(memory / partitionSize);

  const result = [];

  for (let i = 0; i < processes.length; i++) {
    if (i < partitions && processes[i] <= partitionSize) {
      result.push({
        process: `P${i + 1}`,
        size: processes[i],
        allocated: true,
        partition: i + 1,
        internalFragmentation: partitionSize - processes[i],
      });
    } else {
      result.push({
        process: `P${i + 1}`,
        size: processes[i],
        allocated: false,
        partition: "-",
        internalFragmentation: 0,
      });
    }
  }

  return result;
}

module.exports = mftAlgorithm;