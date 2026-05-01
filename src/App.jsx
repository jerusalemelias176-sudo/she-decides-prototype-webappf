import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Myths from './pages/Myths';
import Help from './pages/Help';
import DecisionFlow from './pages/DecisionFlow';

// The navigation bar that appears on every page except Home
function Navigation() {
  const location = useLocation();
  if (location.pathname === '/') return null;

  return (
    <nav style={{
      background: 'white',
      padding: '15px 20px',
      borderBottom: '1px solid #eee',
      display: 'flex',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <Link to="/" style={{ 
        textDecoration: 'none', 
        color: '#8B5CF6', 
        fontWeight: 'bold', 
        fontSize: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        🏠 Back to Home
      </Link>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/myths" element={<Myths />} />
          <Route path="/help" element={<Help />} />
          <Route path="/decide" element={<DecisionFlow />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}
