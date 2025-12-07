import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./ScoreboardPage.css";

const ScoreboardPage = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  const totalQuestions = user.totalQuestions;

  const score = user.score;
  const percentage = totalQuestions
    ? Math.round((score / totalQuestions) * 100)
    : 0;

  const getGrade = () => {
    if (percentage >= 90)
      return { grade: "A+", emoji: "🏆", message: "Outstanding!" };
    if (percentage >= 80)
      return { grade: "A", emoji: "🌟", message: "Excellent!" };
    if (percentage >= 70)
      return { grade: "B", emoji: "👍", message: "Good Job!" };
    if (percentage >= 60)
      return { grade: "C", emoji: "👌", message: "Not Bad!" };
    if (percentage >= 50)
      return { grade: "D", emoji: "😊", message: "Keep Trying!" };
    return { grade: "F", emoji: "💪", message: "Better Luck Next Time!" };
  };

  const gradeInfo = getGrade();

  return (
    <div className="scoreboard-wrapper">
      <header className="scoreboard-header">
        <h2 className="header-title">📊 Scoreboard</h2>

        <div className="score-nav-buttons">
          <button className="score-nav-btn" onClick={() => navigate("/quiz")}>
            🎯 Quiz Arena
          </button>
          <button
            className="score-nav-btn secondary"
            onClick={() => navigate("/leaderboard")}
          >
            🏆 Leaderboard
          </button>
        </div>
      </header>
      <div className="scoreboard-card-ui">
        <div className="score-header">
          <h1>Quiz Complete {user.name}!</h1>
        </div>

        <div className="score-hero">
          <div className="score-circle-ui">
            <span className="score-value">
              {score}/{totalQuestions}
            </span>
          </div>

          <div className="grade-box">
            <p className="grade-message">
              {gradeInfo.emoji} {gradeInfo.message}{" "}
            </p>
          </div>
        </div>
        <div className="stats-section">
          <div className="stat-box">
            <div className="stat-label percentage">Percentage</div>
            <div className="stat-value">{percentage}%</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Correct Answers</div>
            <div className="stat-value">{score}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Wrong Answers</div>
            <div className="stat-value">{totalQuestions - score}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoreboardPage;
