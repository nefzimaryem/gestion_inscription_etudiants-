import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./SignIn.css";

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const validateForm = () => {
    let newErrors = {};

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setServerError("");
    if (validateForm()) {
      try {
        const response = await axios.post("http://localhost:5000/api/users/signin", {
          email,
          password,
        });
  
        if (response.status === 200) {
          navigate("/timetable");
        } else {
          setServerError(response.data.message || "Sign-in failed.");
        }
      } catch (error) {
        setServerError("Error connecting to the server.");
      }
    }
  };
  

  return (
    <div className="upload-container">
      <div className="upload-overlay"></div>
      <div className="upload-content">
        <h1 className="upload-header">THE SKY IS WAITING FOR YOU</h1>
        <form className="upload-form" onSubmit={handleSignIn}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          {errors.password && <p className="error">{errors.password}</p>}

          {serverError && <p className="error">{serverError}</p>}

          <button type="submit" className="button-signin">
            Sign In
          </button>

          <p className="question">
            Don't have an account?
            <Link to="/" className="signup-link">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignIn;

