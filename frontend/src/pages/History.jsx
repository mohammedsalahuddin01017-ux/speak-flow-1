import "../styles/history.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const History = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sessions");
      setSessions(res.data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  const deleteSession = async (id) => {
    const confirmDelete = window.confirm("Delete this session?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/sessions/${id}`);
      fetchSessions();
    } catch (error) {
      console.error("Error deleting session:", error);
    }
  };

  const chartData = sessions.map((session, index) => ({
    name: `Session ${index + 1}`,
    wpm: session.wpm || 0,
    clarity: session.clarityScore || 0,
    confidence: session.confidenceScore || 0
  }));

  const totalSessions = sessions.length;

  const averageWPM =
    totalSessions > 0
      ? Math.round(
          sessions.reduce((sum, s) => sum + (s.wpm || 0), 0) / totalSessions
        )
      : 0;

  const averageClarity =
    totalSessions > 0
      ? Math.round(
          sessions.reduce((sum, s) => sum + (s.clarityScore || 0), 0) / totalSessions
        )
      : 0;

  const averageConfidence =
    totalSessions > 0
      ? Math.round(
          sessions.reduce((sum, s) => sum + (s.confidenceScore || 0), 0) / totalSessions
        )
      : 0;

  return (
    <div className={darkMode ? "dark history-container" : "history-container"}>
      <h2 className="title">📊 Performance History</h2>

      <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      {sessions.length === 0 ? (
        <div className="empty-box">
          <h2>📭</h2>
          <h3>No Sessions Yet</h3>
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="stats-container">
            <div className="stat-card">
              <h4>Total Sessions</h4>
              <h2>{totalSessions}</h2>
            </div>
            <div className="stat-card">
              <h4>Average WPM</h4>
              <h2>{averageWPM}</h2>
            </div>
            <div className="stat-card">
              <h4>Clarity</h4>
              <h2>{averageClarity}</h2>
            </div>
            <div className="stat-card">
              <h4>Confidence</h4>
              <h2>{averageConfidence}</h2>
            </div>
          </div>

          {/* Chart */}
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="wpm" stroke="#6a11cb" strokeWidth={3} />
                <Line type="monotone" dataKey="clarity" stroke="#00c9ff" strokeWidth={3} />
                <Line type="monotone" dataKey="confidence" stroke="#ff6a00" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Sessions */}
          {sessions.map((session, index) => (
            <div key={session._id} className="session-card">
              <h4>Session {index + 1}</h4>

              <p>📝 Word Count: {session.wordCount}</p>
              <p>⚡ WPM: {session.wpm}</p>
              <p>🚫 Filler Words: {session.fillerCount}</p>
              <p>🎯 Clarity: {session.clarityScore}</p>
              <p>💪 Confidence: {session.confidenceScore}</p>
              <p>⏱ Duration: {session.duration}s</p>
              <p>💡 {session.suggestion}</p>

              <button
                className="delete-btn"
                onClick={() => deleteSession(session._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default History;