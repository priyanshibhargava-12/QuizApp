import { createContext, useState, useContext } from "react";

const QuizContext = createContext();

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used within QuizProvider");
  }
  return context;
};

export const QuizProvider = ({ children }) => {
  const [answers, setAnswers] = useState({});
  const [currentQuestions, setCurrentQuestions] = useState([]);

  const saveAnswer = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentQuestions([]);
  };

  const setQuestions = (questions) => {
    setCurrentQuestions(questions);
  };

  const value = {
    answers,
    saveAnswer,
    resetQuiz,
    currentQuestions,
    setQuestions,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
export default QuizContext;
