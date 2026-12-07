import React, { useState, useEffect } from "react";
import API_BASE_URL from "../api/api";
import "../css/Home.css";

function Home({ onStartQuiz, onStudentLogin, onRegister }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/quizzes/list/`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch quizzes");
        }
        return response.json();
      })
      .then((data) => {
        setQuizzes(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching quizzes:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">

          <span className="hero-badge">
            ✨ Welcome to QuizMaster
          </span>

          <h1>
            Learn More.
            <br />
            <span>Play Smart.</span>
            <br />
            Test Yourself!
          </h1>

          <p>
            Test your knowledge, improve your skills
            and discover something new every day.
          </p>

          <div className="hero-buttons">
            <button
              className="start-btn"
              onClick={() => {
                document.getElementById("quizzes").scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              Explore Quizzes →
            </button>

            {onRegister && (
              <button
                className="register-btn"
                onClick={onRegister}
              >
                Create Account
              </button>
            )}
          </div>

          <div className="hero-stats">
            <div>
              <h3>{quizzes.length}+</h3>
              <p>Available Quizzes</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>Learn Anytime</p>
            </div>

            <div>
              <h3>100%</h3>
              <p>Fun Learning</p>
            </div>
          </div>

        </div>

        <div className="hero-image">
          <div className="quiz-illustration">
            <div className="quiz-icon">📝</div>
            <h2>Quiz Time!</h2>
            <p>Challenge Your Knowledge</p>
            <div className="quiz-progress">
              <span></span>
            </div>
            <div className="quiz-options">
              <span>✓ Learn</span>
              <span>✓ Practice</span>
              <span>✓ Improve</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUIZ SECTION */}
      <section className="quiz-section" id="quizzes">

        <div className="section-heading">
          <span>TEST YOUR KNOWLEDGE</span>
          <h2>Explore Available Quizzes</h2>
          <p>
            Choose your favourite subject and start learning.
          </p>
        </div>

        {loading && (
          <p className="loading-text">Loading quizzes...</p>
        )}

        {!loading && quizzes.length === 0 && (
          <p className="loading-text">No quizzes available.</p>
        )}

        <div className="quiz-container">

          {quizzes.map((quiz) => (
            <div className="quiz-card" key={quiz.id}>

              <div className="quiz-card-icon">
                📚
              </div>

              <span className="quiz-label">
                {quiz.topic || "General"}
              </span>

              <h3>{quiz.title}</h3>

              <p>
                {quiz.description || "Improve your knowledge with this quiz."}
              </p>

              <div className="quiz-card-bottom">
                <span>
                  📝 {quiz.total_questions ?? "Practice"} Questions
                </span>

                <button
                  onClick={() => onStartQuiz(quiz)}
                >
                  Start Quiz →
                </button>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">

        <div className="section-heading">
          <span>WHY CHOOSE US?</span>
          <h2>Make Learning Better</h2>
        </div>

        <div className="features-container">

          <div className="feature-card">
            <div>🎯</div>
            <h3>Improve Knowledge</h3>
            <p>Test yourself and improve your subject knowledge.</p>
          </div>

          <div className="feature-card">
            <div>⏱️</div>
            <h3>Timed Quizzes</h3>
            <p>Challenge yourself with exciting timed quizzes.</p>
          </div>

          <div className="feature-card">
            <div>🏆</div>
            <h3>Check Your Results</h3>
            <p>View your scores and track your performance.</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2>QuizMaster</h2>
        <p>Learn • Practice • Improve</p>
        <p>© 2026 Online Quiz System | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default Home;