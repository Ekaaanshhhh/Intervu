// server.js

import express from "express";
import cors from "cors";
import { ENV } from "./lib/env.js";
import path from "path";

const app = express();
const PORT = ENV.PORT;
const __dirname = path.resolve();

// Middleware
app.use(cors());
app.use(express.json());

if(ENV.NODE_ENV === "production"){
  app.use(express.static(path.join(__dirname,"../frontend/dist")));

  app.get("/{*any}", (req, res) => {
  res.sendFile(path.join(__dirname,"../frontend/dist/index.html"));
})
}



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