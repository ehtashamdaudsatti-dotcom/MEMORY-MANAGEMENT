const express = require("express");

const router = express.Router();

const {
  runMFT,
  runMVT,
} = require("../controllers/memoryController");

router.post("/mft", runMFT);

router.post("/mvt", runMVT);

module.exports = router;