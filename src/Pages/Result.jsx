import React from "react";
import "../css/Result.css";

function Result({ score, total, onRestart, onGoHome, onTryAnother })  {
  return (
    <div className="result-page">
      <div className="result-box">
        <h1>Quiz Completed 🎉</h1>

        <h2>Your Result</h2>

        <div className="score-circle">
          {score} / {total}
        </div>

        <p>Correct Answers: {score}</p>
        <p>Total Questions: {total}</p>

        <h3>
          Your Score: {total > 0 ? Math.round((score / total) * 100) : 0}%
        </h3>

        <button onClick={onRestart}>
          Play Again
        </button>

        <button onClick={onTryAnother}>
          Try Another Quiz
        </button>

        <button onClick={onGoHome}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Result;