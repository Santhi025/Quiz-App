// import React from 'react'

// const Question = ({question,onAnswerClick= () => {} }) => {
//   return (
//     <div className='question'>
//       <h2>{question.question}</h2>
//       <ul className='options'>
//         {question.answerOptions.map((option)=>{
//             return(
//                 <li key={option.text}>
//                 <button onClick={() => onAnswerClick(option.isCorrect)}>{option.text}</button>
//             </li>
//             );
//         })}
//       </ul>
//     </div>
//   )
// }

// export default Question


import React from "react";

const Question = ({
  question,
  onAnswerClick = () => {},
  currentIndex,
  totalQuestions,
  answered,
  timeLeft
}) => {
  return (
    <div className="question">
      <p>
        Question {currentIndex + 1} of {totalQuestions}
      </p>

      <p>Time left: {timeLeft}s</p>

      <h2>{question.question}</h2>

      <ul className="options">
        {question.answerOptions.map((option) => (
          <li key={option.text}>
            <button
              className={
                answered
                  ? option.isCorrect
                    ? "correct"
                    : "wrong"
                  : ""
              }
              disabled={answered}
              onClick={() =>
                onAnswerClick(option.isCorrect, option.text)
              }
            >
              {option.text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Question;
