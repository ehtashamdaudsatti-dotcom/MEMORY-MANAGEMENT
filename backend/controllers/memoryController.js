const mftAlgorithm = require("../utils/mftAlgorithm");
const mvtAlgorithm = require("../utils/mvtAlgorithm");

const runMFT = (req, res) => {
  const { memory, processes } = req.body;

  const result = mftAlgorithm(memory, processes);

  res.json({
    success: true,
    algorithm: "MFT",
    data: result,
  });
};

const runMVT = (req, res) => {
  const { memory, processes } = req.body;

  const result = mvtAlgorithm(memory, processes);

  res.json({
    success: true,
    algorithm: "MVT",
    data: result,
  });
};

module.exports = {
  runMFT,
  runMVT,
};