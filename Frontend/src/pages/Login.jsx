import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import "../styles/Auth.css";
import {API_URL} from "../config/api";

const getRedirectPath = (user, requestedPath) => {
  if (String(user?.role || "").toLowerCase() === "admin") {
    return requestedPath?.startsWith("/admin") ? requestedPath : "/admin";
  }

  if (requestedPath && !requestedPath.startsWith("/admin")) {
    return requestedPath;
  }

  return "/";
};

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const requestedPath = location.state?.from;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(location.state?.message || "");

  const completeLogin = (data) => {
    login(data.user, data.token);
    setEmail("");
    setPassword("");
    navigate(getRedirectPath(data.user, requestedPath), { replace: true });
  };

  const submitPasswordLogin = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch( `${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.message || "Login failed.");
        return;
      }

      completeLogin(data);
    } catch (loginError) {
      console.error(loginError);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={submitPasswordLogin} className="auth-form auth-form-wide">
        <span className="auth-kicker">Welcome back</span>
        <h1>Login To ShopNest</h1>

        {error && <div className="auth-message auth-error">{error}</div>}
        {message && <div className="auth-message auth-success">{message}</div>}

        <label className="auth-field">
          <span>Email Address</span>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            disabled={isLoading}
          />
        </label>

        <label className="auth-field">
          <span>Password</span>
          <div className="password-input-container">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={isLoading}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </label>

        <button type="submit" className="btn" disabled={isLoading}>
          {isLoading ? "Please wait..." : "Login"}
        </button>

        <p>
          Do not have an account? <Link to="/register">Register</Link>
        </p>

        <p>
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
