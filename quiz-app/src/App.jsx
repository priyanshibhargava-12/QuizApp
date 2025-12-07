import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import { QuizProvider } from "./context/quizContext.jsx";
import RegisterPage from "./components/RegisterPage";
import QuizPage from "./components/QuizPage";
import ScoreboardPage from "./components/ScoreboardPage";
import LeaderboardPage from "./components/LeaderboardPage";
import "./App.css";
import "./components/RegisterPage.css";

function App() {
  return (
    <Provider store={store}>
      <QuizProvider>
        <Router>
          <div className="app">
            <Routes>
              <Route path="/" element={<RegisterPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/scoreboard" element={<ScoreboardPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
            </Routes>
          </div>
        </Router>
      </QuizProvider>
    </Provider>
  );
}

export default App;
