import React, { useState, useEffect } from "react";
import "../css/Admin.css";
import QuestionManagement from "./QuestionManagement";

const API_URL = "http://127.0.0.1:8000/api/quizzes/";

function AdminDashboard({ onLogout ,onHome}) {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  const [quizName, setQuizName] = useState("");
  const [quizDescription, setQuizDescription] = useState("");

  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // GET: Fetch All Quizzes and Actual Question Counts
  async function fetchQuizzes() {
    try {
      const response = await fetch(API_URL + "list/");

      if (!response.ok) {
        throw new Error("Failed to fetch quizzes");
      }

      const data = await response.json();

      const formattedQuizzes = await Promise.all(
        data.map(async (quiz) => {
          let questionCount = 0;

          try {
            const questionResponse = await fetch(
              API_URL + quiz.id + "/questions/"
            );

            if (questionResponse.ok) {
              const questionData = await questionResponse.json();
              questionCount = questionData.length;
            }
          } catch (error) {
            console.error("Question Count Error:", error);
          }

          return {
            id: quiz.id,
            name: quiz.title,
            title: quiz.title,
            description: quiz.description,
            questions: questionCount,
          };
        })
      );

      setQuizzes(formattedQuizzes);
    } catch (error) {
      console.error("Quiz Fetch Error:", error);
      alert("Backend Connection Failed!");
    }
  }

  useEffect(() => {
    fetchQuizzes();
  }, []);

  // Add Quiz Form
  function handleAddQuiz() {
    setEditId(null);
    setQuizName("");
    setQuizDescription("");
    setShowForm(true);
  }

  // POST: Add Quiz / PUT: Update Quiz
  async function handleSaveQuiz(e) {
    e.preventDefault();

    const quizData = {
      title: quizName,
      description: quizDescription,
      topic: quizName.replace(/ Quiz$/i, ""),
    };

    try {
      let response;

      if (editId === null) {
        response = await fetch(API_URL + "list/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(quizData),
        });
      } else {
        response = await fetch(API_URL + editId + "/", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(quizData),
        });
      }

      if (!response.ok) {
        const errorData = await response.json();
        console.log("API Error:", errorData);
        alert("Quiz Save Failed! Check Console.");
        return;
      }

      alert(
        editId === null
          ? "Quiz Added Successfully!"
          : "Quiz Updated Successfully!"
      );

      setShowForm(false);
      setQuizName("");
      setQuizDescription("");
      setEditId(null);

      await fetchQuizzes();
    } catch (error) {
      console.error("Quiz Save Error:", error);
      alert("Backend Connection Failed!");
    }
  }

  // Edit Quiz
  function handleEditQuiz(quiz) {
    setEditId(quiz.id);
    setQuizName(quiz.name);
    setQuizDescription(quiz.description);
    setShowForm(true);
  }

  // DELETE: Delete Quiz
  async function handleDeleteQuiz(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Quiz?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(API_URL + id + "/", {
        method: "DELETE",
      });

      if (!response.ok) {
        alert("Quiz Delete Failed!");
        return;
      }

      alert("Quiz Deleted Successfully!");
      await fetchQuizzes();
    } catch (error) {
      console.error("Quiz Delete Error:", error);
      alert("Backend Connection Failed!");
    }
  }

  // Open Question Management
  if (selectedQuiz) {
    return (
      <QuestionManagement
        quiz={selectedQuiz}
        onBack={() => {
          setSelectedQuiz(null);
          fetchQuizzes();
        }}
      />
    );
  }

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <h2>QuizMaster Admin</h2>

        <div>
         <button onClick={onHome}>
          
           Dashboard
           </button>

          <button onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <div className="admin-container">
        <h1>Admin Dashboard</h1>
        <p>Manage your Online Quiz System</p>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <h2>{quizzes.length}</h2>
            <p>Total Quizzes</p>
          </div>

          <div className="admin-stat-card">
            <h2>
              {quizzes.reduce(
                (total, quiz) => total + quiz.questions,
                0
              )}
            </h2>
            <p>Total Questions</p>
          </div>
        </div>

        <div className="quiz-management">
          <div className="management-header">
            <h2>Quiz Management</h2>
            <button onClick={handleAddQuiz}>+ Add Quiz</button>
          </div>

          {showForm && (
            <div className="quiz-form-box">
              <h2>{editId === null ? "Add New Quiz" : "Edit Quiz"}</h2>

              <form onSubmit={handleSaveQuiz}>
                <label>Quiz Name</label>
                <input
                  type="text"
                  placeholder="Enter Quiz Name"
                  value={quizName}
                  onChange={(e) => setQuizName(e.target.value)}
                  required
                />

                <label>Quiz Description</label>
                <input
                  type="text"
                  placeholder="Enter Quiz Description"
                  value={quizDescription}
                  onChange={(e) => setQuizDescription(e.target.value)}
                  required
                />

                <div className="quiz-form-buttons">
                  <button type="submit">
                    {editId === null ? "Add Quiz" : "Update Quiz"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditId(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="admin-quiz-grid">
            {quizzes.map((quiz) => (
              <div className="admin-quiz-card" key={quiz.id}>
                <h3>{quiz.name}</h3>
                <p>{quiz.description}</p>
                <span>{quiz.questions} Questions</span>

                <div className="quiz-card-buttons">
                  <button onClick={() => setSelectedQuiz(quiz)}>
                    Manage Questions
                  </button>

                  <button onClick={() => handleEditQuiz(quiz)}>
                    Edit
                  </button>

                  <button onClick={() => handleDeleteQuiz(quiz.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;