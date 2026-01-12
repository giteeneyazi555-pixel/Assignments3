const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); // to parse JSON bodies

// Import routes
const bookRoutes = require("./routes/book.routes");
app.use("/api", bookRoutes); // all /api routes go here

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Book Library!");
});

// MongoDB connection
const MONGODB_URI = "mongodb://127.0.0.1:27017/book-library";

mongoose
  .connect(MONGODB_URI)
  .then(x => console.log(`Connected to MongoDB: ${x.connection.name}`))
  .catch(err => console.error("Error connecting to MongoDB", err));

// Start the server
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
