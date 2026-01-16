import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // To redirect after success
import "./signup.css";

export default function Signup() {
  const [role, setRole] = useState("Student");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents page refresh

    // Capture form data using the 'name' attributes
    const signupData = {
      full_name: e.target.fullName.value,
      email: e.target.email.value,
      phone_number: e.target.phone.value,
      hostel_type: e.target.hostelType.value,
      hostel_name: e.target.hostelName.value,
      registration_number: e.target.regNum.value,
      role: role,
      password: e.target.password.value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/students/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });

      const result = await response.json();

      if (response.ok) {
        alert("🎉 " + result.message);
        navigate("/login/student"); // Redirect to login page on success
      } else {
        alert("❌ Failed: " + (result.message || "Something went wrong"));
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("🚀 Server connection failed. Check if your backend is running!");
    }
  };

  return (
    <div className="signup-page">
      <div className="bubbles">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>

      <div className="signup-container">
        <h1 className="site-title">Hostel HelpDesk</h1>
        <h2>Signup</h2>
        <p>Welcome! Please fill in your details to create an account.</p>

        {/* Added onSubmit handler here */}
        <form className="signup-form" onSubmit={handleSubmit}>
          <label>Full Name</label>
          {/* Added 'name' attributes to all inputs below */}
          <input name="fullName" type="text" placeholder="Enter your full name" required />

          <label>Email</label>
          <input name="email" type="email" placeholder="Enter your email" required />

          <label>Phone Number</label>
          <input name="phone" type="text" placeholder="Enter your phone number" required />

          <label>Hostel type</label>
          <input name="hostelType" type="text" placeholder="Enter your Hostel type" required />

          <label>Hostel name </label>
          <input name="hostelName" type="text" placeholder="Enter your Hostel name" required />

          <label>Registration Number</label>
          <input name="regNum" type="text" placeholder="Enter your Registration Number" required />

          <label>Role</label>
          <div className="role-buttons">
            {["Caretaker", "Helper", "Student"].map((r) => (
              <button
                type="button"
                key={r}
                className={role === r ? "active" : ""}
                onClick={() => setRole(r)}
              >
                {r}
              </button>
            ))}
          </div>

          <label>Password</label>
          <input name="password" type="password" placeholder="Enter your password" required />

          <button type="submit" className="submit-btn">
            Sign Up
          </button>

          <p className="login-link">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}