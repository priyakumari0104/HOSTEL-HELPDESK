import React from "react";
import "./signup.css"; // Using your existing signup CSS for styling
import { useParams, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { role } = useParams(); // URL parameter fallback

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevents page reload

    // Capture input values from the form
    const loginData = {
      email: e.target[0].value,    // First input field (Email)
      password: e.target[1].value, // Second input field (Password)
    };

    try {
      // API call to backend login endpoint
      const response = await fetch("http://localhost:5000/api/students/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Login Successful! Welcome " + result.user.full_name);
        
        // Store user data in localStorage for session persistence
        localStorage.setItem("user", JSON.stringify(result.user));

        // Get the role from the database response
        const userRole = result.user.role.toLowerCase();
        
        // Dynamic redirection based on role
        if (userRole === "caretaker" || userRole === "admin") {
          navigate("/Admin/dashboard");
        } else if (userRole === "student") {
          navigate("/student/homesec");
        } else if (userRole === "helper") {
          navigate("/helper/dashboard");
        }
      } else {
        // Displays "Invalid credentials" or "User does not exist" from backend
        alert("❌ Error: " + result.message);
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("🚀 Server connection failed. Is your backend running?");
    }
  };

  return (
    <div className="signup-page">
      {/* Animated background bubbles */}
      <div className="bubbles">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>

      <div className="signup-container">
        <h2 className="title">Hostel HelpDesk</h2>
        <h3 className="heading">Login</h3>
        <p className="welcome-text">Welcome back! Please sign in to your account.</p>

        {/* Form linked to handleLogin function */}
        <form className="signup-form" onSubmit={handleLogin}>
          <label>Email</label>
          <input 
            type="email" 
            placeholder="Enter your email" 
            required 
          />

          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter your password" 
            required 
          />

          <button type="submit" className="signup-btn">
            Login
          </button>
        </form>

        <p className="login-text">
          Don’t have an account? <a href="/signup">Create one</a>
        </p>
      </div>
    </div>
  );
};

export default Login;