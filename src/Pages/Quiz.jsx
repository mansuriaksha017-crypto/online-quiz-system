import React, { useState, useEffect } from "react";
import Result from "./Result";
import "../css/Quiz.css";

function Quiz({ quiz,onBack,onGoHome }) {
  const quizName = quiz?.title || quiz?.name || "Quiz";

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  if (!quiz?.id) {
    console.error("Quiz ID Missing:", quiz);
    setLoading(false);
    return;
  }

  setLoading(true);

  fetch(`http://127.0.0.1:8000/api/quizzes/${quiz.id}/questions/`)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error("API Error: " + response.status);
      }
      return response.json();
    })
    .then((data) => {
      console.log("Questions API Data:", data);

      const formattedQuestions = data.map((item) => ({
        question: item.question_text,
        options: [
          item.option_a,
          item.option_b,
          item.option_c,
          item.option_d
        ],
        answer:String(item.correct_answer).trim()
      }));

      setQuestions(formattedQuestions);
      setCurrentIndex(0);
      setSelectedOption("");
      setScore(0);
      setTimeLeft(30);
      setFinished(false);
      setFinalScore(0);
    })
    .catch((error) => {
      console.error("Question Loading Error:", error);
      alert("Questions Load Failed! Check Console.");
    })
    .finally(() => {
      setLoading(false);
    });
}, [quiz?.id]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  

  const currentQuestion = questions[currentIndex];

  // Next Question
  function handleNext() {
    if (finished || !currentQuestion) return;

    let newScore = score;

    if (
     selectedOption.trim() ===
     currentQuestion.answer.trim()
    ) {
      newScore = score + 1;
      setScore(newScore);
    }

    if (currentIndex === questions.length - 1) {
      setFinalScore(newScore);
      setFinished(true);
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption("");
      setTimeLeft(30);
    }
  }

  // Timer
  useEffect(() => {
    if (finished || questions.length === 0) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, finished, currentIndex, selectedOption, score]);

  // Result Page
  if (finished) {
    return (
      <Result
        score={finalScore}
        total={questions.length}
        onRestart={() => {
          setCurrentIndex(0);
          setSelectedOption("");
          setScore(0);
          setTimeLeft(30);
          setFinalScore(0);
          setFinished(false);
        }}
        onTryAnother={onBack}
        onGoHome={onGoHome}
      />
    );
  }
  if (loading) {
  return (
    <div className="quiz-page">
      <h2 className="quiz-loading">
        Loading Questions...
      </h2>
    </div>
  );
}

  // Empty Quiz
  if (questions.length === 0) {
    return (
      <div className="quiz-page">
        <div className="quiz-box">
          <button className="back-dashboard-button" onClick={onBack}>
            ← Back to Dashboard
          </button>

          <h2>No Questions Available!</h2>
          <p>Admin એ આ Quiz માં હજી Questions ઉમેર્યા નથી.</p>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="quiz-page">
      <div className="quiz-box">

        <button className="back-dashboard-button" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>{quizName}</h1>
        <p>Selected Quiz:{quizName}</p>

        <div className="quiz-info">
          <p>
            Question {currentIndex + 1} / {questions.length}
          </p>

          <p>Time: {timeLeft}s</p>
        </div>

        <div className="quiz-progress">
          <div
            className="quiz-progress-bar"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`
            }}
          ></div>
        </div>

        <h2>{currentQuestion.question}</h2>

        <div className="quiz-options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={
                selectedOption === option ? "selected-option" : ""
              }
              onClick={() => setSelectedOption(option)}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>

        <button
          className="next-button"
          onClick={handleNext}
          disabled={!selectedOption}
        >
          {currentIndex === questions.length - 1
            ? "Finish Quiz"
            : "Next Question"}
        </button>

      </div>
    </div>
  );
}

export default Quiz;