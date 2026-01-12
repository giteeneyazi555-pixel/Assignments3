const express = require("express");
const app = express();

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Book Library!");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
