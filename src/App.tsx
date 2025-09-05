import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import "./App.css";
import Login from "./components/Login";
import { useEffect, useState, useCallback } from "react";
import Employees from "./components/Employees";
import Navbar from "./components/Navbar";
import {jwtDecode} from "jwt-decode";
import Project from "./components/Project";
import NewEmployee from "./components/NewEmployee";
import NewProject from "./components/NewProject";
import Teams from "./components/Teams";
import NewTeam from "./components/NewTeam";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import HomePage from "./components/HomePage";

interface DecodedToken {
  exp: number;
  sub: string;
  role: string;
}

function App() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedInState] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const handleLogout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    setUsername(null);
    setRole(null);
    setIsLoggedInState(false);
    navigate("/login");
  }, [navigate]);
  // İlk yüklemede token kontrolü
  useEffect(() => {
    const initializeAuth = () => {
      const token = localStorage.getItem("token");
      const storedUsername = localStorage.getItem("username");
      const storedRole = localStorage.getItem("role");

      if (token) {
        try {
          const decoded: DecodedToken = jwtDecode(token);
          const now = Date.now() / 1000;
          
          if (decoded.exp < now) {
            // Token süresi dolmuş
            handleLogout();
          } else {
            // Token geçerli
            setUsername(storedUsername);
            setRole(decoded.role || storedRole); // Decoded role'ü öncelikle kullan
            setIsLoggedInState(true);
          }
        } catch (err) {
          console.error("Token decode hatası:", err);
          handleLogout();
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, [handleLogout]);

  const handleLogin = (token: string, username: string, role: string) => {
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
    localStorage.setItem("role", role);

    setUsername(username);
    setRole(role);
    setIsLoggedInState(true);
    navigate("/projects");
  };

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {isLoggedIn && <Navbar username={username} role={role} onLogout={handleLogout} />}
      <Routes>
        <Route path="/login" element={<Login setIsLoggedIn={handleLogin} />} />
        <Route path="/employees" element={isLoggedIn ? <Employees role={role}/> : <Navigate to="/login" />} />
        <Route path="/projects" element={isLoggedIn ? <Project role={role}/> : <Navigate to="/login" />} />
        <Route path="/teams" element={isLoggedIn ? <Teams role={role}/> : <Navigate to="/login" />} />
        <Route path="/newEmployee" element={isLoggedIn ? <NewEmployee role={role}/> : <Navigate to="/login" />} />
        <Route path="/newProject" element={isLoggedIn ? <NewProject role={role}/> : <Navigate to="/login" />} />
        <Route path="/newTeam" element={isLoggedIn ? <NewTeam role={role}/> : <Navigate to="/login" />} />
        <Route path="/" element={isLoggedIn ? <Project role={role}/> : <Navigate to="/login" />} />
      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;