import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, username, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/music-encrypt', label: 'Encrypt Music' },
    { path: '/music-decrypt', label: 'Decrypt Music' },
    { path: '/image-encrypt', label: 'Encrypt Image' },
    { path: '/image-decrypt', label: 'Decrypt Image' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/settings', label: 'Settings' },
  ];

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src="/assets/logo.png" alt="CipherMuse Logo" className="logo-image" />
          <div className="logo-content">
            <span className="logo-text">CipherMuse</span>
            <span className="logo-subtitle">Halloween Edition</span>
          </div>
        </Link>

        <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
          {isAuthenticated ? (
            <>
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="nav-label">{item.label}</span>
                </Link>
              ))}
              <div className="user-menu">
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className={`nav-link login-link ${location.pathname === '/login' ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="nav-label">Login</span>
            </Link>
          )}
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
