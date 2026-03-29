const mongoose = require("mongoose");

const SessionSchema = new mongoose.Schema({
  transcript: String,
  wordCount: Number,
  wpm: Number,
  fillerCount: Number,
  clarityScore: Number,
  confidenceScore: Number,
  duration: Number,
  topWords: Array,
  mode: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Session", SessionSchema);