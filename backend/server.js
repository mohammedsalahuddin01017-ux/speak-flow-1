const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

console.log("THIS SERVER FILE IS RUNNING");

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/speakflowpro")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/api", require("./routes/analysis"));
app.use("/api/auth", require("./routes/auth")); 

// Root Route
app.get("/", (req, res) => {
  res.send("SpeakFlow Backend Running");
});

// Test Route
app.get("/api/test", (req, res) => {
  res.json({ message: "API working perfectly" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});