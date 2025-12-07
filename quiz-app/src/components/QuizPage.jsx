import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/quizContext.jsx";
import { saveScore } from "../redux/userSlice";
import { addScore } from "../redux/leaderboardSlice";
import questions from "../data/questions";
import "./QuizPage.css";

const QuizPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [quizQuestions, setQuizQuestions] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const { answers, saveAnswer, setQuestions, resetQuiz } = useQuiz();

  useEffect(() => {
    if (!user.isRegistered) {
      navigate("/");
      return;
    }

    if (quizQuestions.length === 0) {
      const shuffled = [...questions].sort(() => Math.random() - 0.5);
      setQuizQuestions(shuffled);
      setQuestions(shuffled);
      resetQuiz();
    }
  }, [user.isRegistered, navigate]);

  useEffect(() => {
    if (quizQuestions.length > 0) {
      const currentQuestionId = quizQuestions[currentIndex]?.id;
      setSelectedOption(answers[currentQuestionId] || "");
    }
  }, [currentIndex, quizQuestions]);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    const currentQuestion = quizQuestions[currentIndex];
    saveAnswer(currentQuestion.id, option);
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    let score = 0;
    quizQuestions.forEach((question) => {
      if (answers[question.id] === question.correctAnswer) {
        score++;
      }
    });

    dispatch(
      saveScore({
        score: score,
        totalQuestions: quizQuestions.length,
      })
    );

    dispatch(
      addScore({
        name: user.name,
        email: user.email,
        score: score,
      })
    );

    navigate("/scoreboard");
  };

  if (!user.isRegistered || quizQuestions.length === 0) {
    return (
      <div className="page-container">
        <div className="card">
          <p>Loading quiz...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = quizQuestions[currentIndex];
  const progress = ((currentIndex + 1) / quizQuestions.length) * 100;

  return (
    <div className="page-container">
      <header className="quiz-top-header">
        <div className="quiz-title">🎯 Quiz Arena</div>

        <div className="quiz-header-actions">
          <button
            className="header-btn scoreboard-btn"
            onClick={() => navigate("/scoreboard")}
          >
            🧮 Scoreboard
          </button>

          <button
            className="header-btn leaderboard-btn"
            onClick={() => navigate("/leaderboard")}
          >
            🏆 Leaderboard
          </button>
        </div>
      </header>

      <div className="card quiz-card">
        <div className="quiz-headers">
          <h2>Quiz Time! 🎯</h2>
          <p className="user-info">Welcome, {user.name}</p>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="progress-text">
          Question {currentIndex + 1} of {quizQuestions.length}
        </p>

        <div className="question-section">
          <h3 className="question">{currentQuestion.question}</h3>

          <div className="options">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                className={`option ${
                  selectedOption === option ? "selected" : ""
                }`}
                onClick={() => handleOptionSelect(option)}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="navigation-buttons">
          <button
            className="btn btn-secondary"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            ← Previous
          </button>

          {currentIndex < quizQuestions.length - 1 ? (
            <button
              className="btn btn-primary"
              onClick={handleNext}
              disabled={!selectedOption}
            >
              Next →
            </button>
          ) : (
            <button
              className="btn btn-success"
              onClick={handleSubmit}
              disabled={!selectedOption}
            >
              Submit Quiz ✓
            </button>
          )}
        </div>

        <div className="answer-summary">
          <p>
            Answered: {Object.keys(answers).length} / {quizQuestions.length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
