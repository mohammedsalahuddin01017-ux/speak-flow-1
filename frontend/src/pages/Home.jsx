import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [listening, setListening] = useState(false);
  const [timer, setTimer] = useState(0);
  const [intervalId, setIntervalId] = useState(null);

  // 🎤 Start Recording
  const startRecording = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setListening(true);

      const id = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);

      setIntervalId(id);
    };

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      setText(transcript);
    };

    recognition.onend = () => {
      setListening(false);
      clearInterval(intervalId);
    };

    recognition.start();
  };

  // ⛔ Stop Recording
  const stopRecording = () => {
    setListening(false);
    clearInterval(intervalId);
  };

  // 🧠 Analyze Speech
  const analyzeText = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/analyze",
        {
          transcript: text,
        }
      );

      setResult(response.data);
      toast.success("Analysis Completed!");
    } catch (error) {
      toast.error("Analysis Failed");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          width: "500px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "25px" }}>
          🎤 SpeakFlow Analyzer
        </h1>

        {/* Recording Buttons */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <button
            onClick={startRecording}
            style={{
              background: "#4CAF50",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              marginRight: "10px",
              cursor: "pointer",
            }}
          >
            🎤 Record
          </button>

          <button
            onClick={stopRecording}
            style={{
              background: "#f44336",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ⛔ Stop
          </button>

          <p style={{ marginTop: "10px" }}>⏱ Recording Time: {timer} sec</p>
          <p>Status: {listening ? "🎙 Recording..." : "🛑 Stopped"}</p>
        </div>

        {/* ✅ SAFE WAVEFORM (NO LIBRARY) */}
        <div
          style={{
            height: "12px",
            width: "100%",
            background: "#ddd",
            borderRadius: "10px",
            overflow: "hidden",
            marginBottom: "15px",
          }}
        >
          <div
            style={{
              height: "100%",
              width: listening ? "100%" : "0%",
              background: "#667eea",
              transition: "width 0.5s ease",
            }}
          ></div>
        </div>

        {/* Transcript Box */}
        <textarea
          rows="6"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            resize: "none",
          }}
          placeholder="Or type transcript here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Analyze Button */}
        <button
          onClick={analyzeText}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            background: "#667eea",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Analyze Speech
        </button>

        {/* Result Section */}
        {result && (
          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              background: "#f9f9f9",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>📊 Results</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginTop: "10px",
              }}
            >
              <div>📝 Word Count: {result.wordCount}</div>
              <div>⚡ WPM: {result.wpm}</div>
              <div>🚫 Filler Words: {result.fillerCount}</div>
              <div>🎯 Clarity: {result.clarityScore}</div>
              <div>💪 Confidence: {result.confidenceScore}</div>
            </div>

            <div
              style={{
                marginTop: "15px",
                padding: "12px",
                background: "#eef2ff",
                borderRadius: "10px",
              }}
            >
              💡 Suggestion: {result.suggestion}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;