// Create the server
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

// Import authentication routes
const authRoute = require("./routes/authRoute");

// Register API route
app.use("/api/auth", authRoute);

// Default route
app.get("/", (req, res) => {
  res.send("Disaster Relief Backend is Running");
});

module.exports = app;
