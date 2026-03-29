const express = require("express");
const router = express.Router();
const Session = require("../models/Session");

const fillerWords = [
  "um",
  "uh",
  "like",
  "basically",
  "actually",
  "literally",
  "hmm"
];

// 🔍 ANALYZE SPEECH
router.post("/analyze", async (req, res) => {
  console.log("Request received:", req.body);

  try {
    const { transcript, duration = 60, mode = "practice" } = req.body;

    if (!transcript) {
      return res.status(400).json({ error: "Transcript is required" });
    }

    const words = transcript.toLowerCase().split(/\s+/);
    const wordCount = words.length;

    const wpm = Math.round((wordCount / duration) * 60);

    let fillerCount = 0;
    let wordFreq = {};

    words.forEach(word => {
      if (fillerWords.includes(word)) fillerCount++;
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });

    const topWords = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    let clarityScore = 100 - (fillerCount * 2);
    if (wpm < 100 || wpm > 170) clarityScore -= 10;
    if (clarityScore < 0) clarityScore = 0;

    let confidenceScore = clarityScore;
    if (mode === "interview") confidenceScore -= 5;
    if (confidenceScore < 0) confidenceScore = 0;

    // 💡 Suggestion Logic
    let suggestion = "";

    if (wpm < 100) {
      suggestion += "Try to speak a little faster to sound more confident. ";
    }

    if (wpm > 170) {
      suggestion += "You are speaking too fast. Slow down for better clarity. ";
    }

    if (fillerCount > 5) {
      suggestion += "Reduce filler words like 'um' and 'uh' to improve professionalism. ";
    }

    if (clarityScore < 70) {
      suggestion += "Focus on clear pronunciation and structured sentences. ";
    }

    if (confidenceScore > 85) {
      suggestion += "Excellent confidence level! Keep it up. ";
    }

    if (suggestion === "") {
      suggestion = "Great job! Your speaking performance is balanced and strong.";
    }

    // ✅ SAVE EVERYTHING (FIXED)
    const session = new Session({
      transcript,
      wordCount,
      wpm,
      fillerCount,
      clarityScore,
      confidenceScore,
      duration,
      topWords,
      suggestion, // 🔥 IMPORTANT FIX
      mode
    });

    await session.save();

    // ✅ SEND RESPONSE
    res.json({
      wordCount,
      wpm,
      fillerCount,
      clarityScore,
      confidenceScore,
      duration,
      topWords,
      suggestion
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});


// 📜 GET HISTORY
router.get("/sessions", async (req, res) => {
  try {
    const sessions = await Session.find().sort({ createdAt: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch sessions" });
  }
});


// 🗑 DELETE SESSION
router.delete("/sessions/:id", async (req, res) => {
  try {
    await Session.findByIdAndDelete(req.params.id);
    res.json({ message: "Session deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete session" });
  }
});

module.exports = router;