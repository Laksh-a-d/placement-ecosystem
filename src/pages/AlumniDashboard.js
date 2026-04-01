import React, { useState } from "react";

export default function AlumniDashboard({ setRole }) {
  // Local Mock Data for zero-error stability
  const alumniProfile = {
    name: "SURESH_KUMAR",
    company: "MICROSOFT",
    role: "Senior Software Engineer",
    batch: "2022",
    referralsSent: 14
  };

  const pendingMentorships = [
    { id: 101, student: "Rahul Sharma", topic: "System Design", time: "Tomorrow, 6 PM" },
    { id: 102, student: "Ananya Iyer", topic: "React Optimization", time: "Friday, 7 PM" }
  ];

  const [activeTab, setActiveTab] = useState("portal");

  return (
    <div className="alumni-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap');

        .alumni-wrapper {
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

        /* Main Area */
        .main-content { flex: 1; padding: 40px; overflow-y: auto; }

        .welcome-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          padding: 30px;
          border-radius: 12px;
          border: 1px solid #334155;
          margin-bottom: 30px;
          position: relative;
          overflow: hidden;
        }

        .welcome-card::after {
          content: "ALUMNI_NODE";
          position: absolute;
          right: -20px;
          bottom: -10px;
          font-size: 80px;
          font-weight: 900;
          color: rgba(129, 140, 248, 0.05);
          font-family: 'JetBrains Mono';
        }

        .grid-layout { display: grid; grid-template-columns: 1.5fr 1fr; gap: 25px; }

        .action-card {
          background: #1e293b;
          padding: 25px;
          border-radius: 8px;
          border: 1px solid #334155;
        }

        .input-alt {
          width: 100%;
          padding: 12px;
          background: #0f172a;
          border: 1px solid #334155;
          border-radius: 4px;
          color: #fff;
          margin: 15px 0;
          box-sizing: border-box;
        }

        .btn-action {
          background: #818cf8;
          color: #0f172a;
          border: none;
          padding: 12px 24px;
          border-radius: 4px;
          font-weight: 700;
          cursor: pointer;
          width: 100%;
        }

        .mentorship-item {
          background: #0f172a;
          padding: 15px;
          border-radius: 6px;
          margin-bottom: 10px;
          border-left: 3px solid #c084fc;
        }
      `}</style>

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo mono">./PlaceX<span>.alumni</span></div>
        <div 
          className={`nav-item mono ${activeTab === 'portal' ? 'active' : ''}`}
          onClick={() => setActiveTab('portal')}
        >
          [ GIVE_BACK_PORTAL ]
        </div>
        <div 
          className={`nav-item mono ${activeTab === 'network' ? 'active' : ''}`}
          onClick={() => setActiveTab('network')}
        >
          [ STUDENT_DIRECTORY ]
        </div>
        
        <button className="btn-logout mono" onClick={() => setRole(null)}>
          CLOSE_CONNECTION
        </button>
      </aside>

      {/* MAIN VIEW */}
      <main className="main-content">
        <div className="welcome-card">
          <h1 className="mono" style={{ margin: 0 }}>Greetings, {alumniProfile.name}</h1>
          <p style={{ color: '#94a3b8', marginTop: '10px' }}>
            {alumniProfile.role} @ <strong>{alumniProfile.company}</strong> | Batch of {alumniProfile.batch}
          </p>
          <div className="mono" style={{ fontSize: '12px', color: '#818cf8', marginTop: '15px' }}>
            TOTAL_REFERRALS_PUSHED: {alumniProfile.referralsSent}
          </div>
        </div>

        <div className="grid-layout">
          {/* Left Column: Referrals */}
          <div className="action-card">
            <h3 className="mono" style={{ color: '#818cf8' }}>PUSH_NEW_REFERRAL</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>Provide a job link or referral code for your juniors.</p>
            
            <label className="mono" style={{ fontSize: '11px' }}>JOB_TITLE_OR_LINK</label>
            <input className="input-alt mono" placeholder="e.g. SDE-1 Recruitment 2026" />
            
            <button className="btn-action mono">BROADCAST_TO_STUDENTS</button>
          </div>

          {/* Right Column: Mentorship */}
          <div className="action-card">
            <h3 className="mono" style={{ color: '#c084fc' }}>UPCOMING_SESSIONS</h3>
            <div style={{ marginTop: '20px' }}>
              {pendingMentorships.map(session => (
                <div key={session.id} className="mentorship-item">
                  <div className="mono" style={{ fontSize: '13px' }}>{session.student}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>{session.topic}</div>
                  <div style={{ fontSize: '11px', color: '#818cf8', marginTop: '5px' }}>{session.time}</div>
                </div>
              ))}
            </div>
            <button className="mono" style={{ background: 'transparent', border: '1px solid #334155', color: '#94a3b8', padding: '10px', width: '100%', cursor: 'pointer', marginTop: '10px', fontSize: '12px' }}>
              VIEW_ALL_REQUESTS
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}