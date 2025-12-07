import React from "react";
import { useEffect } from "react";

import { useSelector,  useDispatch } from "react-redux";
import { useNavigate} from "react-router-dom";
import "./LeaderboardPage.css";

const LeaderboardPage = () => {
  const scores = useSelector((state) => state.leaderboard.scores);
  const currentUser = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getRankIcon = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `#${index + 1}`;
  };

  useEffect(() => {
  const handleStorageChange = () => {
    const savedScores = JSON.parse(localStorage.getItem("scores"));
    if (savedScores) {
      dispatch({ type: "leaderboard/replaceScores", payload: savedScores });
    }
  };

  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
  };
}, []);


  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="leaderboard-page">
      <div className="quiz-header">
        <div className="logo">🏆 Leaderboard</div>

        <div className="header-button">
          <button className="nav-btn" onClick={() => navigate("/quiz")}>
            🎯 Quiz Arena
          </button>
          <button className="nav-btn" onClick={() => navigate("/scoreboard")}>
            📊 Scoreboard 
          </button>
        </div>
      </div>

      <div className="leaderboard-wrapper">
        <p className="subtitles">Top Performers </p>

        {scores.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">📊</p>
            <p>No scores yet!</p>
            <p className="empty-text">Be the first to take the quiz</p>
            <button className="btn btn-primary" onClick={() => navigate("/quiz")}>
              Start Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="leaderboard-list">
              {scores.map((entry, index) => (
                <div
                  key={index}
                  className={`leaderboard-item ${
                    entry.email === currentUser.email ? "current-user" : ""
                  }`}
                >
                  <div className="rank">
                    <span className="rank-icon">{getRankIcon(index)}</span>
                  </div>

                  <div className="player-info">
                    <div className="player-name">
                      {entry.name}
                      {entry.email === currentUser.email && (
                        <span className="you-badge">You</span>
                      )}
                    </div>
                    
                    <div className="timestamp">
                      {formatDate(entry.timestamp)}
                    </div>
                  </div>

                  <div className="score-badge">
                    <div className="score-number">{entry.score}</div>
                    <div className="score-label">points</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="leaderboard-stats">
              <div className="stat-items">
                <span className="stat-labels">Total Players:</span>
                <span className="stat-values">{scores.length}</span>
              </div>
              <div className="stat-items">
                <span className="stat-labels">Highest Score:</span>
                <span className="stat-values">{scores[0]?.score || 0}</span>
              </div>
              <div className="stat-items">
                <span className="stat-labels">Average Score:</span>
                <span className="stat-values">
                  {scores.length > 0
                    ? (
                        scores.reduce((sum, s) => sum + s.score, 0) /
                        scores.length
                      ).toFixed(1)
                    : 0}
                </span>
              </div>
            </div>
          </>
        )}

        <div className="action-buttons">
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/scoreboard")}
          >
            ← Back to Score
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/quiz")}>
            Take New Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
