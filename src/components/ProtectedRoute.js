import React from "react";
import { Navigate } from "react-router-dom";

/**
 * @param {string} role - The current user's role (from App.js state)
 * @param {string} allowedRole - The role required to access this specific page
 * @param {JSX.Element} children - The Dashboard component to show if authorized
 */
export default function ProtectedRoute({ role, allowedRole, children }) {
  
  // 1. If the user is not logged in at all, kick them to the Login page
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // 2. If the user is logged in but trying to access the WRONG dashboard
  // Example: A Student trying to access /admin
  if (role !== allowedRole) {
    return (
      <div style={{ 
        background: '#0f172a', 
        color: '#ef4444', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        fontFamily: 'JetBrains Mono, monospace'
      }}>
        <div style={{ textAlign: 'center', border: '1px solid #ef4444', padding: '40px', borderRadius: '8px' }}>
          <h2 style={{ margin: 0 }}>[ ACCESS_DENIED ]</h2>
          <p style={{ color: '#94a3b8', marginTop: '10px' }}>
            Current Node: {role.toUpperCase()} <br />
            Required Node: {allowedRole.toUpperCase()}
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            style={{ 
              marginTop: '20px', 
              background: '#ef4444', 
              color: 'white', 
              border: 'none', 
              padding: '10px 20px', 
              cursor: 'pointer',
              fontWeight: 'bold' 
            }}
          >
            RETURN_TO_BASE
          </button>
        </div>
      </div>
    );
  }

  // 3. If everything is correct, show the Dashboard
  return children;
}