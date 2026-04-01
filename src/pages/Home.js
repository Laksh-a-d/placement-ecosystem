import React, { useState } from "react";
import { students, notices } from "../data/data";

export default function Home({ setRole }) {
  const [activeTab, setActiveTab] = useState("analytics");

  return (
    <div className="home-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap');

        .home-wrapper {
          display: flex;
          height: 100vh;
          background: #0f172a;
          color: #e2e8f0;
          font-family: 'Space Grotesk', sans-serif;
        }

        .mono { font-family: 'JetBrains Mono', monospace; }

        /* Sidebar Navigation */
        .sidebar {
          width: 260px;
          background: #1e293b;
          border-right: 1px solid #334155;
          display: flex;
          flex-direction: column;
          padding: 30px 20px;
        }

        .sidebar-logo { font-size: 20px; font-weight: 800; margin-bottom: 40px; color: #fff; }
        .sidebar-logo span { color: #818cf8; }

        .nav-item {
          padding: 12px 15px;
          border-radius: 6px;
          cursor: pointer;
          color: #94a3b8;
          margin-bottom: 8px;
          transition: 0.2s;
          font-size: 14px;
        }

        .nav-item:hover { background: rgba(129, 140, 248, 0.1); color: #818cf8; }
        .nav-item.active { background: #818cf8; color: #0f172a; font-weight: 700; }

        .btn-logout {
          margin-top: auto;
          padding: 10px;
          background: transparent;
          border: 1px solid #ef4444;
          color: #ef4444;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          text-transform: uppercase;
        }

        /* Main Content Area */
        .main-view { flex: 1; padding: 40px; overflow-y: auto; }

        .header-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
        .header-bar h1 { margin: 0; font-size: 28px; letter-spacing: -1px; }

        /* Stats Cards */
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 40px; }
        .stat-card { background: #1e293b; padding: 25px; border-radius: 8px; border: 1px solid #334155; }
        .stat-card h3 { margin: 0; font-size: 12px; color: #818cf8; text-transform: uppercase; letter-spacing: 1px; }
        .stat-card .value { font-size: 32px; font-weight: 700; margin: 10px 0; color: #fff; }

        /* Tables */
        .data-table { width: 100%; border-collapse: collapse; background: #1e293b; border-radius: 8px; overflow: hidden; }
        .data-table th { background: #334155; padding: 15px; text-align: left; font-size: 12px; color: #818cf8; }
        .data-table td { padding: 15px; border-bottom: 1px solid #334155; font-size: 14px; }
        
        .badge { padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 700; }
        .badge.placed { background: rgba(34, 197, 94, 0.2); color: #22c55e; }
        .badge.pending { background: rgba(234, 179, 8, 0.2); color: #eab308; }

        .notice-list { list-style: none; padding: 0; }
        .notice-item { background: #1e293b; padding: 15px; border-radius: 8px; margin-bottom: 10px; border-left: 4px solid #818cf8; }
        .notice-item h4 { margin: 0 0 5px 0; font-size: 15px; }
        .notice-item p { margin: 0; font-size: 12px; color: #94a3b8; }
      `}</style>

      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar">
        <div className="sidebar-logo mono">./PlaceX<span>.tpo</span></div>
        <div className={`nav-item mono ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
          [ ANALYTICS_DB ]
        </div>
        <div className={`nav-item mono ${activeTab === 'students' ? 'active' : ''}`} onClick={() => setActiveTab('students')}>
          [ STUDENT_LIST ]
        </div>
        <div className={`nav-item mono ${activeTab === 'notices' ? 'active' : ''}`} onClick={() => setActiveTab('notices')}>
          [ BROADCASTS ]
        </div>
        
        <button className="btn-logout mono" onClick={() => setRole(null)}>
          TERMINATE_SESSION
        </button>
      </aside>

      {/* MAIN VIEW */}
      <main className="main-view">
        <div className="header-bar">
          <h1 className="mono">System_Dashboard::v0.1</h1>
          <div className="mono" style={{fontSize: '12px', color: '#818cf8'}}>Admin: TPO_Officer</div>
        </div>

        {activeTab === 'analytics' && (
          <div className="tab-content">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total_Candidates</h3>
                <div className="value">{students.length}</div>
              </div>
              <div className="stat-card">
                <h3>Placement_Ratio</h3>
                <div className="value">50%</div>
              </div>
              <div className="stat-card">
                <h3>Avg_Package</h3>
                <div className="value">8.4 LPA</div>
              </div>
            </div>

            <div className="stat-card" style={{width: 'auto'}}>
              <h3 style={{marginBottom: '20px'}}>System_Logs_Recent</h3>
              <ul className="notice-list">
                {notices.map(notice => (
                  <li key={notice.id} className="notice-item">
                    <h4>{notice.title}</h4>
                    <p>{notice.date} | Priority: {notice.type}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="tab-content">
            <table className="data-table">
              <thead>
                <tr className="mono">
                  <th>CANDIDATE_ID</th>
                  <th>BRANCH</th>
                  <th>CGPA</th>
                  <th>READINESS</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td className="mono">{student.name}</td>
                    <td>{student.branch}</td>
                    <td>{student.cgpa}</td>
                    <td>
                      <div style={{width: '100px', height: '6px', background: '#334155', borderRadius: '3px'}}>
                        <div style={{width: `${student.readiness}%`, height: '100%', background: '#818cf8', borderRadius: '3px'}}></div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${student.status.toLowerCase()}`}>
                        {student.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'notices' && (
          <div className="tab-content">
             <div className="stat-card">
                <h3 style={{marginBottom: '20px'}}>BROADCAST_NEW_COMMAND</h3>
                <input 
                  type="text" 
                  placeholder="Enter notice title..." 
                  className="mono"
                  style={{width: '100%', padding: '12px', background: '#0f172a', border: '1px solid #334155', borderRadius: '4px', color: '#fff', marginBottom: '15px'}}
                />
                <button className="mono" style={{background: '#818cf8', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer'}}>
                  EXECUTE_SEND
                </button>
             </div>
          </div>
        )}
      </main>
    </div>
  );
}