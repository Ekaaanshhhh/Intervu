// server.js

import express from "express";
import cors from "cors";
import { ENV } from "./lib/env.js";
import path from "path";
import connectDB from "./lib/db.js";
import { connect } from "http2";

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
app.get("/",(req,res)=>{
  res.send("Hello World");
})




const StartServer = async()=>{
  try {
    await connectDB();
    app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
  } catch (error) {
    console.log("Error starting the server",error);
  }
}

// Start Server


StartServer();