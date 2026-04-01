import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Home from "./pages/Home"; // TPO Dashboard
import StudentDashboard from "./pages/StudentDashboard";
import AlumniDashboard from "./pages/AlumniDashboard";

export default function App() {
  const [view, setView] = useState("landing"); // landing, login, student, admin, alumni
  const [user, setUser] = useState(null);

  const handleLogin = (role, name) => {
    setUser({ role, name });
    setView(role); // Moves to student, admin, or alumni view
  };

  const handleLogout = () => {
    setUser(null);
    setView("landing");
  };

  return (
    <div className="App">
      {view === "landing" && <LandingPage onStart={() => setView("login")} />}
      
      {view === "login" && (
        <Login onLogin={handleLogin} onBack={() => setView("landing")} />
      )}

      {view === "student" && <StudentDashboard setRole={handleLogout} />}
      {view === "admin" && <Home setRole={handleLogout} />}
      {view === "alumni" && <AlumniDashboard setRole={handleLogout} />}
    </div>
  );
}