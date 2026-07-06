import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, LayoutDashboard, CheckSquare } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-panel" style={{
      margin: '16px 16px 0 16px',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: '16px',
      zIndex: 100,
    }}>
      {/* Brand Logo */}
      <Link to="/" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
        color: 'var(--text-primary)',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
        }}>
          <CheckSquare size={20} color="#fff" />
        </div>
        <span style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: '1.25rem',
          letterSpacing: '-0.02em',
        }}>
          Vortex<span className="hero-glow">Tasks</span>
        </span>
      </Link>

      {/* Navigation Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {user ? (
          <>
            <Link
              to="/dashboard"
              className="btn"
              style={{
                background: isActive('/dashboard') ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                borderColor: isActive('/dashboard') ? 'var(--primary)' : 'transparent',
                color: isActive('/dashboard') ? 'var(--text-primary)' : 'var(--text-secondary)',
                padding: '8px 16px',
              }}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </Link>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '6px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '8px',
              border: '1px solid var(--border-glass)',
            }}>
              <User size={16} color="var(--text-secondary)" />
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {user.username}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="btn btn-secondary btn-icon"
              title="Log Out"
              style={{ padding: '8px' }}
            >
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="btn"
              style={{
                color: 'var(--text-secondary)',
                textDecoration: 'none',
              }}
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="btn btn-primary"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
