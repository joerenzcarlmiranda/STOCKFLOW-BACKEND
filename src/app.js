const express = require("express");
const app = express();

// Global Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({ message: "StockFlow API running" }); });

module.exports = app;