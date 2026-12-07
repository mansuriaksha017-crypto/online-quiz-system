import React, { useState } from "react";
import "../css/Login.css";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful!");
        localStorage.setItem("token",data.token);
        localStorage.setItem("studentEmail",data.email);

        localStorage.setItem("studentName", data.name);
        localStorage.setItem("studentEmail", data.email);

      onLoginSuccess({
       name: data.name,
       email: data.email,
     });

        setEmail("");
        setPassword("");
      } else {
        alert("Invalid Email or Password!");
      }
    } catch (error) {
      alert("Backend connection failed!");
      console.error(error);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Student Login</h1>
        <p>Login to start your quiz</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="register-text">
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
}

export default Login;