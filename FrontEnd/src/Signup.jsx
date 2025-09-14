import React, { useState } from "react";
import { Mail, Lock, User, Rocket } from "lucide-react";
import "./Signup.css";

import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async () => {
    setIsLoading(true);
    setError("");
    setSuccess("");

    if (!name || !email || !password) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:2000/api/Register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "Signup failed");
      } else {
        setSuccess("Signup successful! Redirecting...");

        setTimeout(() => {
          navigate("/"); // redirect to login
        }, 1000);
      }
    } catch (err) {
      setError("Server not responding. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <Rocket className="rocket-icon" />
          </div>
          <h1 className="login-title">Create Account</h1>
          <p className="login-subtitle">Sign up to Career Passport</p>
        </div>

        <div className="login-form">
          {/* Name */}
          <div className="input-group">
            <label htmlFor="name" className="input-label">Name</label>
            <div className="input-wrapper">
              <User className="input-icon" />
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Email */}
          <div className="input-group">
            <label htmlFor="email" className="input-label">Email</label>
            <div className="input-wrapper">
              <Mail className="input-icon" />
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password */}
          <div className="input-group">
            <label htmlFor="password" className="input-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Error & Success */}
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          {/* Submit */}
          <button
            onClick={handleSignup}
            disabled={isLoading}
            className={`login-button ${isLoading ? "loading" : ""}`}
          >
            {isLoading ? "Signing up..." : "Sign Up"}
          </button>
        </div>

        <div className="login-footer">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="switch-link"
            disabled={isLoading}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
