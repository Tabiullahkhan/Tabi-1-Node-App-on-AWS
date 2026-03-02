const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

app.get("/", (req, res) => {
  res.json({
    message: "AWS Deployment Test 🚀",
    environment: NODE_ENV,
    hostname: os.hostname(),
    uptime: process.uptime(),
    memoryUsage: process.memoryUsage().rss
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date(),
    uptime: process.uptime()
  });
});

app.listen(PORT, () => {
  console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
});