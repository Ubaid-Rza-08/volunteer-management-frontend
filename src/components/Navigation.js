import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <i className="fas fa-heart"></i>
          <span>Intern & Volunteer Hub</span>
        </Link>

        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <i className="fas fa-home"></i>
            Home
          </Link>

          {!user && (
            <>
              <Link 
                to="/apply" 
                className={`nav-link ${location.pathname === '/apply' ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <i className="fas fa-plus-circle"></i>
                Apply Now
              </Link>
              <Link 
                to="/login" 
                className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <i className="fas fa-sign-in-alt"></i>
                Login
              </Link>
              <Link 
                to="/register" 
                className={`nav-link nav-cta ${location.pathname === '/register' ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <i className="fas fa-user-plus"></i>
                Register
              </Link>
            </>
          )}

          {user && (
            <>
              <Link 
                to={user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard'} 
                className={`nav-link ${location.pathname.includes('dashboard') ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <i className="fas fa-tachometer-alt"></i>
                Dashboard
              </Link>
              
              {user.role === 'ADMIN' && (
                <Link 
                  to="/admin/dashboard" 
                  className={`nav-link ${location.pathname === '/admin/dashboard' ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  <i className="fas fa-shield-alt"></i>
                  Admin Panel
                </Link>
              )}

              <div className="nav-user">
                <div className="user-info">
                  <span className="user-avatar">
                    {user.fullName?.charAt(0).toUpperCase() || 'U'}
                  </span>
                  <div className="user-details">
                    <span className="user-name">{user.fullName}</span>
                    <span className="user-role">{user.role}</span>
                  </div>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt"></i>
                  Logout
                </button>
              </div>
            </>
          )}
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;