import React, { useState, useEffect } from "react";
import "../css/Dashboard.css";

function Dashboard({ onStartQuiz, onLogout, student }){
  const [showProfile, setShowProfile] = useState(false);
  const [quizzes, setQuizzes] = useState([]);
  function handleQuizSelection(quiz) {
  onStartQuiz(quiz);
}

  useEffect(() => {
  fetch("http://127.0.0.1:8000/api/quizzes/list/")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load quizzes");
      }
      return response.json();
    })
    .then((data) => {
      setQuizzes(data.filter((quiz) => quiz.is_active));
    })
    .catch((error) => {
      console.error("Error loading quizzes:", error);
    });
}, []);
  return (
    <div className="student-dashboard">

      <div className="dashboard-header">
        <h1>Student Dashboard 🎓</h1>

        <p>
          Welcome, {student?.name || "Student"}!
        </p>

        <p>Select a Quiz and Start Learning!</p>

        <div className="student-header-buttons">
          <button onClick={() => setShowProfile(true)}>
            My Profile
          </button>

          <button onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-quiz-grid">
        {quizzes.map((quiz) => (
          <div className="student-quiz-card" key={quiz.id}>

            <div className="quiz-icon">📝</div>

            <h2>{quiz.title || quiz.name}</h2>

            <p>{quiz.description}</p>

           <button
            type="button"
           onClick={() => {
           console.log("START QUIZ CLICKED", quiz);
            onStartQuiz(quiz);
           }}
           >
             Start Quiz →
            </button>

          </div>
        ))}
        
      </div>

      {showProfile && (
        <div className="profile-overlay">
          <div className="profile-box">

            <h2>Student Profile 👤</h2>

            <p>
              <strong>Name:</strong> {student?.name || "Student"}
            </p>

            <p>
              <strong>Email:</strong> {student?.email || "Not Available"}
            </p>

            <button onClick={() => setShowProfile(false)}>
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;