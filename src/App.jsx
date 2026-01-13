// import { useState } from 'react';
// import './App.css';
// import questions from "./constants/questions";
// import Question from './components/questions';
// import Result from './components/result';
// function App() {
//   const[currentQuestion, setCurrentQuestion] = useState(0);
//   const[userAnswers, setUserAnswers] = useState([]);
//   //function to handle answer click
//   const handleNextQuestion = (isCorrect) => {
//     setCurrentQuestion(currentQuestion + 1);
//     setUserAnswers([...userAnswers, isCorrect]);
//   };
//   //function to reset the quiz
//   const resetQuiz = () => {
//     setCurrentQuestion(0);
//     setUserAnswers([]);
//   };

//   return (
//     <div className="App">
//       <h1>World Quiz</h1>
//       {/* Questions Component */}
//       {currentQuestion < questions.length && (
//         <Question question={questions[currentQuestion]} onAnswerClick={handleNextQuestion}/>
//       )}
//       {/* Results Component */}
//       {currentQuestion === questions.length && (  <Result 
//       userAnswers={userAnswers}
//       questions={questions}
//       resetQuiz={resetQuiz}
//       />)}
//     </div>
//   )
// }

// export default App


import React, { useEffect, useState } from "react";
import "./App.css";
import questions from "./constants/questions.json";
import Question from "./components/questions";
import Result from "./components/result";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  const handleAnswerClick = (isCorrect, text) => {
    if (answered) return;

    setAnswered(true);
    setUserAnswers((prev) => [
      ...prev,
      { correct: isCorrect, selected: text }
    ]);

    setTimeout(() => {
      const next = currentQuestion + 1;
      if (next < questions.length) {
        setCurrentQuestion(next);
        setAnswered(false);
        setTimeLeft(15);
      } else {
        setShowResult(true);
      }
    }, 800);
  };

  useEffect(() => {
    if (answered || showResult) return;

    if (timeLeft === 0) {
      handleAnswerClick(false, "No Answer");
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, answered, showResult]);

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setUserAnswers([]);
    setShowResult(false);
    setAnswered(false);
    setTimeLeft(15);
  };

  return (
    <div className="App">
      {!showResult ? (
        <Question
          question={questions[currentQuestion]}
          onAnswerClick={handleAnswerClick}
          currentIndex={currentQuestion}
          totalQuestions={questions.length}
          answered={answered}
          timeLeft={timeLeft}
        />
      ) : (
        <Result
          userAnswers={userAnswers}
          questions={questions}
          resetQuiz={resetQuiz}
        />
      )}
    </div>
  );
}

export default App;
