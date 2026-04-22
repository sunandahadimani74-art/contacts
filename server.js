const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Serve files from current folder (NOT public)
app.use(express.static(__dirname));

// 👉 Load index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// API
app.post("/login", (req, res) => {
  const token = req.body.token;

  if (!token) {
    return res.status(400).json({ message: "No token received" });
  }

  console.log("Received token:", token);

  res.json({ message: "Login successful" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});