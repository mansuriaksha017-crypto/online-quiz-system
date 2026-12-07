import React, { useEffect, useState } from "react";
import "../css/QuizSelection.css";

function QuizSelection({ onSelectQuiz }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/quizzes/list/")
      .then((response) => response.json())
      .then((data) => {
        setQuizzes(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading Quizzes...</h2>;

  return (
    <div className="quiz-selection-page">
      <h1>Select Your Quiz</h1>

      {quizzes.length === 0 ? (
        <p>No Quizzes Available!</p>
      ) : (
        quizzes.map((quiz) => (
          <div className="quiz-card" key={quiz.id}>
            <h2>{quiz.title}</h2>
            <p>{quiz.description}</p>
            <p>Topic: {quiz.topic}</p>
            <p>Total Questions: {quiz.total_questions}</p>

            <button onClick={() => onSelectQuiz(quiz)}>
              Start Quiz
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default QuizSelection;