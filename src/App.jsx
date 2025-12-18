import { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./components/forms/LoginForm";
import RegistrationForm from "./components/forms/RegistrationForm";
import Dashboard from "./components/Dashboard";
import { AuthContext } from "./context/AuthContext";
import "./App.css";
import "./components/Dashboard.css";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Login route */}
          <Route
            path="/login"
            element={
              user ? <Navigate to="/dashboard" /> : <LoginForm />
            }
          />

          {/* Registration route */}
          <Route
            path="/register"
            element={
              user ? <Navigate to="/dashboard" /> : <RegistrationForm />
            }
          />

          {/* Dashboard route - protected */}
          <Route
            path="/dashboard"
            element={
              user ? <Dashboard /> : <Navigate to="/login" />
            }
          />

          {/* Catch all unmatched routes */}
          <Route path="*" element={<Navigate to="/login" />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
