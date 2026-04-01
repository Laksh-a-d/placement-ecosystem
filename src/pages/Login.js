import React, { useState } from "react";

export default function Login({ onLogin, onBack }) {
  const [selectedRole, setSelectedRole] = useState("student");

  const handleSignIn = () => {
    // Simulating a login by passing the role back to App.js
    // In a real app, you'd verify credentials here
    onLogin(selectedRole, selectedRole === "admin" ? "TPO Officer" : "User");
  };

  return (
    <div className="login-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap');

        .login-wrapper {
          font-family: 'Space Grotesk', sans-serif;
          background: #0f172a;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e2e8f0;
        }

        .mono { font-family: 'JetBrains Mono', monospace; }

        .login-card {
          width: 100%;
          max-width: 400px;
          background: #1e293b;
          padding: 40px;
          border-radius: 8px;
          border: 1px solid #334155;
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
          position: relative;
        }

        .login-card::before {
          content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 3px;
          background: linear-gradient(90deg, #818cf8, #c084fc);
        }

        .login-header { text-align: center; margin-bottom: 30px; }
        .login-header h2 { font-size: 24px; color: #ffffff; margin-bottom: 8px; }
        .login-header p { color: #94a3b8; font-size: 14px; }

        .role-selector {
          display: flex;
          gap: 10px;
          margin-bottom: 25px;
          background: #0f172a;
          padding: 5px;
          border-radius: 6px;
        }

        .role-btn {
          flex: 1;
          padding: 10px;
          border: none;
          background: transparent;
          color: #94a3b8;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
          border-radius: 4px;
          transition: 0.2s;
        }

        .role-btn.active {
          background: #334155;
          color: #818cf8;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .input-group { margin-bottom: 20px; }
        .input-group label { display: block; font-size: 12px; color: #94a3b8; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px; }
        
        .input-group input {
          width: 100%;
          padding: 12px;
          background: #0f172a;
          border: 1px solid #334155;
          border-radius: 4px;
          color: white;
          font-family: 'JetBrains Mono', monospace;
          box-sizing: border-box;
        }

        .input-group input:focus {
          outline: none;
          border-color: #818cf8;
          box-shadow: 0 0 10px rgba(129, 140, 248, 0.2);
        }

        .btn-login {
          width: 100%;
          padding: 14px;
          background: #818cf8;
          color: #0f172a;
          border: none;
          border-radius: 4px;
          font-weight: 800;
          cursor: pointer;
          text-transform: uppercase;
          margin-top: 10px;
          transition: 0.2s;
        }

        .btn-login:hover {
          box-shadow: 0 0 20px rgba(129, 140, 248, 0.4);
          transform: translateY(-1px);
        }

        .btn-back {
          display: block;
          width: 100%;
          text-align: center;
          margin-top: 20px;
          background: transparent;
          border: none;
          color: #64748b;
          font-size: 13px;
          cursor: pointer;
          text-decoration: underline;
        }

        .btn-back:hover { color: #94a3b8; }
      `}</style>

      <div className="login-card">
        <div className="login-header">
          <h2 className="mono">AUTHENTICATE_</h2>
          <p>Access the PlaceX Protocol nodes.</p>
        </div>

        {/* ROLE SWITCHER */}
        <div className="role-selector mono">
          <button 
            className={`role-btn ${selectedRole === "student" ? "active" : ""}`}
            onClick={() => setSelectedRole("student")}
          >
            STUDENT
          </button>
          <button 
            className={`role-btn ${selectedRole === "admin" ? "active" : ""}`}
            onClick={() => setSelectedRole("admin")}
          >
            STAFF/TPO
          </button>
          <button 
            className={`role-btn ${selectedRole === "alumni" ? "active" : ""}`}
            onClick={() => setSelectedRole("alumni")}
          >
            ALUMNI
          </button>
        </div>

        <div className="input-group">
          <label className="mono">Identification_ID</label>
          <input type="text" placeholder="e.g. PX-2026-001" defaultValue="DEMO_USER" />
        </div>

        <div className="input-group">
          <label className="mono">Access_Key</label>
          <input type="password" placeholder="••••••••" defaultValue="password123" />
        </div>

        <button className="btn-login mono" onClick={handleSignIn}>
          Init_Session
        </button>

        <button className="btn-back mono" onClick={onBack}>
          [ Return_to_Main ]
        </button>
      </div>
    </div>
  );
}