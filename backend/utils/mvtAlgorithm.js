function mvtAlgorithm(memory, processes) {
  let remainingMemory = memory;

  const result = [];

  for (let i = 0; i < processes.length; i++) {
    if (processes[i] <= remainingMemory) {
      result.push({
        process: `P${i + 1}`,
        size: processes[i],
        allocated: true,
        remainingMemory:
          remainingMemory - processes[i],
      });

      remainingMemory -= processes[i];
    } else {
      result.push({
        process: `P${i + 1}`,
        size: processes[i],
        allocated: false,
        remainingMemory,
      });
    }
  }

  return result;
}

module.exports = mvtAlgorithm;