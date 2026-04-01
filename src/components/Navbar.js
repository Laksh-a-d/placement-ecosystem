import React from "react";

export default function Navbar({ userName, role, onLogout }) {
  // Get current date for the "System Time" feel
  const systemTime = new Date().toLocaleTimeString();

  return (
    <nav className="hack-navbar">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');

        .hack-navbar {
          background: #1e293b;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 30px;
          border-bottom: 1px solid #334155;
          color: #e2e8f0;
          font-family: 'JetBrains Mono', monospace;
          z-index: 1000;
        }

        .nav-left { display: flex; align-items: center; gap: 20px; }
        .system-status { display: flex; align-items: center; gap: 8px; font-size: 11px; color: #22c55e; }
        .status-dot { width: 8px; height: 8px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 8px #22c55e; }

        .nav-center { font-size: 13px; color: #94a3b8; }
        .nav-center span { color: #818cf8; font-weight: 700; }

        .nav-right { display: flex; align-items: center; gap: 25px; }
        
        .user-profile { display: flex; align-items: center; gap: 10px; cursor: pointer; }
        .avatar-box { 
          width: 32px; 
          height: 32px; 
          background: #334155; 
          border: 1px solid #818cf8; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          border-radius: 4px;
          font-weight: 800;
          color: #818cf8;
        }

        .btn-term {
          background: transparent;
          border: 1px solid #ef4444;
          color: #ef4444;
          padding: 5px 12px;
          font-size: 11px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 700;
          transition: 0.2s;
        }
        .btn-term:hover { background: rgba(239, 68, 68, 0.1); }
      `}</style>

      <div className="nav-left">
        <div className="system-status">
          <div className="status-dot"></div>
          <span>NODE_ACTIVE__{role?.toUpperCase()}</span>
        </div>
      </div>

      <div className="nav-center">
        SYS_TIME: [ <span>{systemTime}</span> ] | UPTIME: [ <span>99.9%</span> ]
      </div>

      <div className="nav-right">
        <div className="user-profile">
          <div className="avatar-box">{userName ? userName[0] : "U"}</div>
          <span style={{ fontSize: "12px" }}>{userName || "DEMO_USER"}</span>
        </div>
        <button className="btn-term" onClick={onLogout}>
          [ EXIT ]
        </button>
      </div>
    </nav>
  );
}