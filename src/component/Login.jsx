import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Auth.css'

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // basic validation
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }
    // simulate login success
    alert("Login Successful - Welcome to UrbanWardrobe!");
    // after login, redirect or do something, e.g.:
    navigate("/");  // home page
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login to UrbanWardrobe</h2>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="you@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-auth">Login</button>
        <p>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
