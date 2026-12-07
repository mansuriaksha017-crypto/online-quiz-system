import React from "react";
import "../css/Navbar.css";

function Navbar({ onHome, onStudentLogin, onRegister, onAdminLogin,onProfile }) {
  return (
    <nav className="main-navbar">

      <div className="navbar-logo" onClick={onHome}>
        Online Quiz
      </div>

      <div className="navbar-links">
        <button onClick={onHome}>Home</button>

        <button onClick={onProfile}>
          Student Profile
        </button>

        <button onClick={onStudentLogin}>
          Student Login
        </button>

        <button onClick={onRegister}>
          Register
        </button>

        <button className="admin-nav-button" onClick={onAdminLogin}>
          Admin Login
        </button>
      </div>

    </nav>
  );
}

export default Navbar;