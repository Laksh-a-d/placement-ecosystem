import React from "react";

export default function LandingPage({ onStart }) {
  return (
    <div className="hack-container">
      {/* STYLING BLOCK 
          Using a template literal to ensure CSS is parsed correctly as a string.
      */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap');

        .hack-container {
          font-family: 'Space Grotesk', sans-serif;
          color: #e2ebf0;
          background-color: #0f172a;
          margin: 0;
          padding: 0;
          min-height: 100vh;
        }

        .mono { font-family: 'JetBrains Mono', monospace; }

        .hack-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 6%;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #1e293b;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .logo { font-size: 20px; font-weight: 700; letter-spacing: -1px; }
        .logo span { color: #818cf8; }

        .btn-connect {
          background: transparent;
          color: #818cf8;
          border: 1px solid #818cf8;
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 700;
          transition: 0.3s;
        }

        .btn-connect:hover {
          background: rgba(129, 140, 248, 0.1);
          box-shadow: 0 0 15px rgba(129, 140, 248, 0.3);
        }

        .hero {
          padding: 140px 6% 100px;
          text-align: center;
          background: radial-gradient(circle at 50% 0%, #1e1b4b 0%, #0f172a 70%);
        }

        .hero h1 {
          font-size: clamp(40px, 8vw, 72px);
          margin-bottom: 20px;
          line-height: 1;
        }

        .hero h1 span {
          background: linear-gradient(90deg, #818cf8, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero p {
          color: #94a3b8;
          max-width: 600px;
          margin: 0 auto 40px;
          font-size: 18px;
        }

        .btn-launch {
          background: #818cf8;
          color: #0f172a;
          border: none;
          padding: 16px 32px;
          font-size: 16px;
          font-weight: 800;
          border-radius: 4px;
          cursor: pointer;
          transition: 0.2s;
        }

        .btn-launch:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 30px rgba(129, 140, 248, 0.5);
        }

        .grid-section {
          padding: 80px 6%;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }

        .node-card {
          background: #1e293b;
          border: 1px solid #334155;
          padding: 30px;
          border-radius: 8px;
          transition: 0.3s;
        }

        .node-card:hover {
          border-color: #818cf8;
        }

        .node-card h3 { color: #fff; margin: 15px 0; }
        .node-card p { color: #94a3b8; font-size: 14px; line-height: 1.6; }
        .node-label { color: #818cf8; font-size: 11px; font-weight: 800; }

        footer {
          padding: 50px;
          text-align: center;
          color: #475569;
          border-top: 1px solid #1e293b;
        }
      `}</style>

      {/* NAVIGATION BAR */}
      <nav className="hack-nav">
        <div className="logo mono">./PlaceX<span>.root</span></div>
        <button className="btn-connect mono" onClick={onStart}>
          [ CONNECT_DEVICE ]
        </button>
      </nav>

      {/* HERO SECTION */}
      <header className="hero">
        <div className="mono" style={{ color: "#818cf8", marginBottom: "20px", fontSize: "14px" }}>
          // INITIALIZING_PLACEMENT_PROTOCOL_v0.1
        </div>
        <h1>Automated <span>Hiring</span> Kernel</h1>
        <p>
          A high-performance ecosystem bridging the gap between Students, 
          Management, and Alumni through a unified data pipeline.
        </p>
        <button className="btn-launch mono" onClick={onStart}>
          INIT_SYSTEM_INTERFACE
        </button>
      </header>

      {/* CORE MODULES SECTION */}
      <section className="grid-section">
        {/* Node_01: Student Module */}
        <div className="node-card">
          <div className="node-label mono">NODE_01</div>
          <h3 className="mono">Student_Hub</h3>
          <p>Query company databases, track readiness scores, and manage AI-generated resumes.</p>
        </div>

        {/* Node_02: TPO Module */}
        <div className="node-card">
          <div className="node-label mono">NODE_02</div>
          <h3 className="mono">TPO_Command</h3>
          <p>Execute bulk notifications, filter eligibility criteria, and visualize placement analytics.</p>
        </div>

        {/* Node_03: Alumni Module */}
        <div className="node-card">
          <div className="node-label mono">NODE_03</div>
          <h3 className="mono">Alumni_Link</h3>
          <p>Submit referral nodes, conduct mentorship sessions, and integrate industry job feeds.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mono">
        git_commit: [b4cK4tH0n_2026] | Built for Performance
      </footer>
    </div>
  );
}