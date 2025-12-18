import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/AuthService";
import "./LoginForm.css";
import { AuthContext } from "../../context/AuthContext";

const LoginForm = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const response = await loginUser({ email, password });

      if (response?.data?.email) {
        // Store user and mark logged in
        login({ email: response.data.email });
        localStorage.setItem("user", JSON.stringify(response.data));

        // Show success briefly before navigating
        setMessage("Login successful! Redirecting...");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        setError("Invalid credentials. Please try again.");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please try again.");
    }
  };

  return (
    <div className="login-page-wrapper"> {/* single root element */}
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="symbol coin">₹</div>
        <div className="symbol card">💳</div>
        <div className="symbol note">💵</div>
        <div className="symbol note2">💵</div>
         <div className="symbol coin">💰</div>
        <div className="symbol card2">💳</div>
        <div className="symbol coin2">₹</div>
        <div className="symbol coin2">💰</div>
        <div className="symbol coin3">₹</div>
        
      </div>

      {/* Login Form */}
      <div className="login-container">
        <h1>Fin-Pay</h1>

        {/* Success and error messages */}
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="signup-section">
          Don’t have an account?{" "}
          <button
            className="signup-button1"
            onClick={() => navigate("/register")}
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
