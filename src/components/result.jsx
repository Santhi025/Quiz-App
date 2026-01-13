// import React from 'react'

// const Result = ({userAnswers, questions, resetQuiz = ()=>{} }) => {
//     const correctAnswers = userAnswers.filter(answer => answer).length;
//   return (
//     <div className='results'>
//       <h2>Results</h2>
//       <p>You answered {correctAnswers} out of {questions.length} questions correctly.
//         <span onClick={resetQuiz}>Click here to Retry</span>
//         </p>

//         <ul>{
//         questions.map((question, index) => {
//             return <li key={index} data-correct={userAnswers[index]}>
//                 Q{index+1}.{question.question}
//             </li>
//         })}
//         </ul>
//     </div>
//   )
// }

// export default Result;


import React from "react";

const Result = ({ userAnswers, questions, resetQuiz = () => {} }) => {
  const correctAnswers = userAnswers.filter((a) => a.correct).length;
  const percentage = Math.round(
    (correctAnswers / questions.length) * 100
  );

  return (
    <div className="results">
      <h2>Results</h2>

      <h3>Score: {percentage}%</h3>

      <p>
        You answered {correctAnswers} out of {questions.length} questions
        correctly.
      </p>

      <p>
        {percentage >= 70
          ? "Excellent work!"
          : percentage >= 40
          ? "Good effort!"
          : "Keep practicing!"}
      </p>

      <span onClick={resetQuiz}>Click here to Retry</span>

      <ul>
        {questions.map((question, index) => (
          <li
            key={index}
            data-correct={userAnswers[index]?.correct}
          >
            Q{index + 1}. {question.question}
            <br />
            Your answer: {userAnswers[index]?.selected}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Result;
