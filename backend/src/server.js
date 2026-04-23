// server.js

import express from "express";
import cors from "cors";
import { ENV } from "./lib/env.js";

const app = express();
const PORT = ENV.PORT;

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("🚀Intervu Server is running on port " + PORT);
});

// Health Check Route
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is healthy" });
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});