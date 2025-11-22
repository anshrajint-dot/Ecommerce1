import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "./Signup.css";

const Signup = ({ setToken }) => {
  // 1️⃣ State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 2️⃣ Handlers
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear previous error

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        formData
      );

      // Save token & redirect
      localStorage.setItem("token", response.data.token);
      setToken(response.data.token);
      navigate("/");

    } catch (err) {
      // Show proper backend error or fallback
      const message = err.response?.data?.msg || err.response?.data?.error || "Signup failed!";
      setError(message);
      alert(message); // optional popup
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/google-login",
        { token: credentialResponse.credential }
      );
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      navigate("/");
    } catch (err) {
      setError("Google login failed!");
      alert("Google login failed!");
    }
  };

  const handleGoogleFailure = () => {
    setError("Google login failed!");
    alert("Google login failed!");
  };

  // 3️⃣ JSX
  return (
    <div className="signup-card">
      <h2>Sign Up</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div className="form-group">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
          />
          <label>Name</label>
        </div>

        {/* Email */}
        <div className="form-group">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <label>Email</label>
        </div>

        {/* Password */}
        <div className="form-group">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />
          <label>Password</label>
        </div>

        {/* Phone */}
        <div className="form-group">
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number (optional)"
          />
          <label>Phone Number (optional)</label>
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Sign Up
        </button>
      </form>

      {/* Login link */}
      <p className="login-link">
        Already registered? <Link to="/login">Login here</Link>
      </p>

      {/* Google login */}
      <div className="google-login">
        <GoogleLogin onSuccess={handleGoogleSuccess} onError={handleGoogleFailure} />
      </div>

      <div className="other-login">
        <p>Or login using phone number via OTP </p>
      </div>
    </div>
  );
};

export default Signup;
