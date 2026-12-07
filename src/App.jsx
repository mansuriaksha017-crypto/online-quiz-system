import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import QuizSelection from "./components/QuizSelection";
import Quiz from "./Pages/Quiz";
import AdminLogin from "./Pages/AdminLogin";
import AdminDashboard from "./Pages/AdminDashboard";
import "./css/Profile.css";

function App() {
  const [student, setStudent] = useState(() => {
   const token = localStorage.getItem("token");
   const email = localStorage.getItem("studentEmail");
   const name = localStorage.getItem("studentName");

   if (token && email) {
     return {
       name: name || "",
       email: email
    };
  }

    return null;
  });

  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "home"
  );

  const [selectedQuiz, setSelectedQuiz] = useState(null);
  

  function handleStudentLogin() {
    setPage("login");
  }

  function handleStudentRegister() {
    setPage("register");
  }

  function handleAdminLogin() {
    setPage("adminLogin");
  }

  function handleStartQuiz(quiz) {
    setSelectedQuiz(quiz);
    setPage("quiz");
  }
  function handleQuizSelection(quiz) {
    setSelectedQuiz(quiz);
    setPage("quiz");
}

  function handleGOHOME() {
    setSelectedQuiz(null);
    setPage("dashboard");
  }

  function handleProfile() {
    if (student) {
      setPage("profile");
    } else {
      alert("Please Login First!");
      setPage("login");
    }
  }

  async function handleLogout() {
  const token = localStorage.getItem("token");

  try {
    if (token) {
      await fetch("http://127.0.0.1:8000/api/logout/", {
        method: "POST",
        headers: {
          Authorization: `Token ${token}`,
        },
      });
    }
  } catch (error) {
    console.error("Logout API Error:", error);
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("studentEmail");
    localStorage.removeItem("studentName");
    setStudent(null);
    setPage("home");
  }
}

  return (
    <>
      {page !== "quiz" && page !== "adminDashboard" && (
        <Navbar
          onHome={() => setPage("home")}
          onStudentLogin={handleStudentLogin}
          onRegister={handleStudentRegister}
          onAdminLogin={handleAdminLogin}
          onProfile={handleProfile}
          student={student}
        />
      )}

      {page === "home" && 
      <Home 
        onStartQuiz={(quizName) => {
      if (student) {
        handleStartQuiz(quizName);
      } else {
        setSelectedQuiz(quizName);
        setPage("login");
      }
    }}
    onStudentLogin={handleStudentLogin}
    onRegister={handleStudentRegister}
      />}

      {page === "login" && (
        <Login
          onLoginSuccess={(user) => {
            setStudent(user);
            if (selectedQuiz){
              setPage("quiz");
            }else{
              setPage("dashboard");
            }
            
          }}
        />
      )}

      {page === "register" && (
        <Register
          onGoToLogin={() => setPage("login")}
        />
      )}

      {page === "dashboard" && (
        <Dashboard
          student={student}
          onStartQuiz={handleQuizSelection}
          onLogout={handleLogout}
        />
      )}

      {page === "profile" && student && (
        <div className="profile-page">
          <div className="profile-card">
            <div className="profile-icon">👤</div>

            <h1>Student Profile</h1>

            <div className="profile-details">
              <p>
                <strong>Student Name:</strong>{" "}
                {student.name || student.fullName || "Student"}
              </p>

              <p>
                <strong>Email:</strong> {student.email}
              </p>
            </div>

            <button
              className="profile-home-button"
              onClick={() => setPage("home")}
            >
              Back to Home
            </button>

            <button
              className="profile-logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {page === "quizSelection" && (
  <QuizSelection onSelectQuiz={handleStartQuiz} />
)}
      {page === "quiz" && (
        <Quiz
          quiz={selectedQuiz}
          onBack={() => setPage("dashboard")}
          onGoHome={handleGOHOME}
        />
      )}

      {page === "adminLogin" && (
        <AdminLogin
          onLogin={() => setPage("adminDashboard")}
        />
      )}

      {page === "adminDashboard" && (
        <AdminDashboard
          onLogout={() => setPage("adminLogin")}
          onHome={() =>
          setPage("dashboard")}
        />
      )}
    </>
  );
}

export default App;