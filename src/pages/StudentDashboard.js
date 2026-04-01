import React, { useState } from "react";

export default function StudentDashboard({ setRole }) {
  // Local Mock Data to ensure 0 errors during the hackathon
  const studentProfile = {
    name: "RAHUL_SHARMA",
    id: "PX-2026-088",
    readiness: 82,
    branch: "Computer Science",
    cgpa: 8.8
  };

  const activeJobs = [
    { id: 1, company: "Google", role: "SDE Intern", package: "12 LPA", status: "Applied" },
    { id: 2, company: "Microsoft", role: "Cloud Support", package: "10 LPA", status: "Open" },
    { id: 3, company: "Zomato", role: "Product Designer", package: "8 LPA", status: "Closing Soon" }
  ];

  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="std-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap');

        .std-wrapper {
          display: flex;
          height: 100vh;
          background: #0f172a;
          color: #e2e8f0;
          font-family: 'Space Grotesk', sans-serif;
        }

        .mono { font-family: 'JetBrains Mono', monospace; }

        /* Sidebar */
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

        .btn-exit {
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

        /* Main Content */
        .main-content { flex: 1; padding: 40px; overflow-y: auto; }

        .top-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 30px; }
        
        .card {
          background: #1e293b;
          padding: 25px;
          border-radius: 8px;
          border: 1px solid #334155;
        }

        /* Readiness Gauge */
        .readiness-box {
          text-align: center;
          border: 2px solid #818cf8;
          position: relative;
        }
        .readiness-value { font-size: 48px; font-weight: 800; color: #818cf8; margin: 10px 0; }
        .readiness-label { font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 2px; }

        /* Job Grid */
        .job-grid { display: grid; grid-template-columns: 1fr; gap: 15px; }
        .job-card {
          background: #0f172a;
          padding: 20px;
          border-radius: 8px;
          border: 1px solid #334155;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: 0.2s;
        }
        .job-card:hover { border-color: #818cf8; }

        .btn-apply {
          background: #818cf8;
          color: #0f172a;
          border: none;
          padding: 8px 20px;
          border-radius: 4px;
          font-weight: 700;
          cursor: pointer;
        }

        .status-applied { color: #22c55e; font-weight: 700; font-size: 12px; }
      `}</style>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo mono">./PlaceX<span>.std</span></div>
        <div 
          className={`nav-item mono ${activeTab === 'overview' ? 'active' : ''}`} 
          onClick={() => setActiveTab('overview')}
        >
          [ PROFILE_NODE ]
        </div>
        <div 
          className={`nav-item mono ${activeTab === 'jobs' ? 'active' : ''}`} 
          onClick={() => setActiveTab('jobs')}
        >
          [ OPPORTUNITIES ]
        </div>
        <div className="nav-item mono">[ MOCK_TESTS ]</div>
        
        <button className="btn-exit mono" onClick={() => setRole(null)}>
          TERMINATE_SESSION
        </button>
      </aside>

      {/* MAIN VIEW */}
      <main className="main-content">
        <header style={{ marginBottom: '40px' }}>
          <h1 className="mono">Student_Interface::v0.1</h1>
          <p style={{ color: '#94a3b8' }}>Session Active for: {studentProfile.name}</p>
        </header>

        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="top-stats">
              <div className="card readiness-box">
                <div className="readiness-label mono">Readiness_Score</div>
                <div className="readiness-value mono">{studentProfile.readiness}%</div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>+5% from last mock test</div>
              </div>

              <div className="card">
                <h3 className="mono" style={{ color: '#818cf8', marginTop: 0 }}>Academic_Summary</h3>
                <p><strong>ID:</strong> {studentProfile.id}</p>
                <p><strong>Branch:</strong> {studentProfile.branch}</p>
                <p><strong>Current CGPA:</strong> {studentProfile.cgpa}</p>
                <button className="mono" style={{ background: 'transparent', color: '#818cf8', border: '1px solid #818cf8', padding: '5px 10px', fontSize: '11px', cursor: 'pointer' }}>
                  GENERATE_RESUME_v2
                </button>
              </div>
            </div>

            <div className="card">
              <h3 className="mono" style={{ color: '#818cf8', marginTop: 0 }}>Recommended_Actions</h3>
              <ul className="mono" style={{ fontSize: '13px', color: '#94a3b8' }}>
                <li> Complete "System Design" mock module</li>
                <li> Alumni Suresh Kumar (Microsoft) invited you to refer</li>
                <li> Update project links in portfolio</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="tab-content">
            <h2 className="mono" style={{ marginBottom: '20px' }}>Live_Placement_Drives</h2>
            <div className="job-grid">
              {activeJobs.map(job => (
                <div key={job.id} className="job-card">
                  <div>
                    <h3 style={{ margin: 0 }}>{job.company}</h3>
                    <p style={{ margin: '5px 0', color: '#94a3b8', fontSize: '14px' }}>{job.role} | {job.package}</p>
                  </div>
                  {job.status === "Applied" ? (
                    <span className="status-applied mono">✓ APPLIED</span>
                  ) : (
                    <button className="btn-apply mono">INIT_APPLICATION</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}