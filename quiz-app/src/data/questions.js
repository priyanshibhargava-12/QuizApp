// src/data/questions.js

const questions = [
  {
    id: 1,
    question:
      "Which method is used to add an element to the end of an array in JavaScript?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: "push()",
  },
  {
    id: 2,
    question: "What is the correct way to create a React component?",
    options: [
      "function MyComponent() {}",
      "const MyComponent = () => {}",
      "class MyComponent extends React.Component {}",
      "All of the above",
    ],
    correctAnswer: "All of the above",
  },
  {
    id: 3,
    question: "Which hook is used to manage state in functional components?",
    options: ["useEffect", "useContext", "useState", "useRef"],
    correctAnswer: "useState",
  },
  {
    id: 4,
    question: "What will `typeof null` return in JavaScript?",
    options: ["null", "object", "undefined", "string"],
    correctAnswer: "object",
  },
  {
    id: 5,
    question: "Which command is used to create a new React application?",
    options: [
      "npm start react-app",
      "npx create-react-app my-app",
      "npm install react-app",
      "npm generate react-app",
    ],
    correctAnswer: "npx create-react-app my-app",
  },
  {
    id: 6,
    question:
      "Which lifecycle method is used to make API calls in class components?",
    options: [
      "componentWillUnmount",
      "componentDidMount",
      "shouldComponentUpdate",
      "componentDidUpdate",
    ],
    correctAnswer: "componentDidMount",
  },
  {
    id: 7,
    question: "What does the `map()` method return?",
    options: ["A string", "A number", "A new array", "An object"],
    correctAnswer: "A new array",
  },
  {
    id: 8,
    question: "Which hook runs after every render by default?",
    options: ["useMemo", "useEffect", "useCallback", "useId"],
    correctAnswer: "useEffect",
  },
  {
    id: 9,
    question: "What is JSX?",
    options: [
      "A JavaScript extension that allows writing HTML in JS",
      "A JSON format",
      "A CSS preprocessor",
      "A build tool",
    ],
    correctAnswer: "A JavaScript extension that allows writing HTML in JS",
  },
  {
    id: 10,
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    correctAnswer: "const",
  },
];

export default questions;
