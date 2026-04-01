import React from "react";

/**
 * @param {string} role - Current active node (student, admin, alumni)
 * @param {Array} menuItems - Array of { id, label, icon }
 * @param {string} activeTab - The current highlighted tab ID
 * @param {Function} onTabChange - Function to switch views
 * @param {Function} onLogout - Function to terminate session
 */
export default function Sidebar({ role, menuItems, activeTab, onTabChange, onLogout }) {
  return (
    <aside className="hack-sidebar">
      <style>{`
        .hack-sidebar {
          width: 260px;
          background: #1e293b;
          border-right: 1px solid #334155;
          display: flex;
          flex-direction: column;
          padding: 30px 20px;
          height: 100vh;
          position: sticky;
          top: 0;
          box-sizing: border-box;
        }

        .sidebar-logo { 
          font-family: 'JetBrains Mono', monospace;
          font-size: 20px; 
          font-weight: 800; 
          margin-bottom: 50px; 
          color: #fff; 
        }
        .sidebar-logo span { color: #818cf8; }

        .nav-group { flex: 1; }

        .nav-item {
          font-family: 'JetBrains Mono', monospace;
          padding: 14px 16px;
          border-radius: 6px;
          cursor: pointer;
          color: #94a3b8;
          margin-bottom: 10px;
          transition: all 0.2s ease;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid transparent;
        }

        .nav-item:hover { 
          background: rgba(129, 140, 248, 0.05); 
          color: #818cf8; 
          border-color: rgba(129, 140, 248, 0.2);
        }

        .nav-item.active { 
          background: #818cf8; 
          color: #0f172a; 
          font-weight: 700; 
          box-shadow: 0 4px 15px rgba(129, 140, 248, 0.2);
        }

        .sidebar-footer {
          padding-top: 20px;
          border-top: 1px solid #334155;
        }

        .btn-terminate {
          width: 100%;
          padding: 12px;
          background: transparent;
          border: 1px solid #ef4444;
          color: #ef4444;
          border-radius: 4px;
          cursor: pointer;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          transition: 0.2s;
        }

        .btn-terminate:hover {
          background: #ef4444;
          color: #fff;
        }
      `}</style>

      <div className="sidebar-logo">
        ./PlaceX<span>.{role}</span>
      </div>

      <nav className="nav-group">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activeTab === item.id ? "active" : ""}`}
            onClick={() => onTabChange(item.id)}
          >
            <span>{item.icon}</span>
            <span>[ {item.label.toUpperCase()} ]</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="btn-terminate" onClick={onLogout}>
          TERMINATE_SESSION
        </button>
      </div>
    </aside>
  );
}