const express = require("express");
const cors = require("cors");

const memoryRoutes = require("./routes/memoryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Memory Management Backend Running"
  });
});

app.use("/api/memory", memoryRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});

module.exports = app;