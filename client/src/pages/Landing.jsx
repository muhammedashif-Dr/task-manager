import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Sparkles, Zap, CheckCircle2 } from 'lucide-react';

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="animate-fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      padding: '40px 20px',
      textAlign: 'center',
    }}>
      {/* Decorative Top Pill */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: 'rgba(99, 102, 241, 0.1)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
        color: '#a5b4fc',
        padding: '6px 16px',
        borderRadius: '9999px',
        fontSize: '0.8rem',
        fontWeight: 600,
        marginBottom: '28px',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
      }}>
        <Sparkles size={14} />
        Now Powered by Vortex Flow
      </div>

      {/* Hero Headings */}
      <h1 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2.5rem, 6vw, 4rem)',
        fontWeight: 800,
        lineHeight: '1.1',
        maxWidth: '800px',
        marginBottom: '20px',
        letterSpacing: '-0.03em',
      }}>
        Streamline Your Workflow. <br />
        <span className="hero-glow">Own Your Day.</span>
      </h1>

      <p style={{
        fontSize: 'clamp(1rem, 2vw, 1.15rem)',
        color: 'var(--text-secondary)',
        maxWidth: '600px',
        lineHeight: '1.6',
        marginBottom: '36px',
      }}>
        A secure, sleek, and intuitive dashboard designed to capture, organize, and track your daily targets. Engineered with modern aesthetics and blazing speed.
      </p>

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        marginBottom: '80px',
      }}>
        {user ? (
          <Link to="/dashboard" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
            <span>Go to Dashboard</span>
          </Link>
        ) : (
          <>
            <Link to="/register" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
              <span>Get Started Free</span>
            </Link>
            <Link to="/login" className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
              <span>Sign In</span>
            </Link>
          </>
        )}
      </div>

      {/* Features Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '24px',
        width: '100%',
        maxWidth: '1000px',
      }}>
        {/* Feature 1 */}
        <div className="glass-panel" style={{ padding: '30px', textAlign: 'left' }}>
          <div style={{
            background: 'rgba(99, 102, 241, 0.1)',
            color: 'var(--primary)',
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}>
            <Zap size={22} />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Lightning Speed</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Instantly create, status-toggle, search, and update tasks without page reloads. Optimized for focus.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="glass-panel" style={{ padding: '30px', textAlign: 'left' }}>
          <div style={{
            background: 'rgba(139, 92, 246, 0.1)',
            color: 'var(--secondary)',
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}>
            <Shield size={22} />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Secured by JWT</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Your account and data are secured with industry-standard bcrypt encryption and JSON Web Tokens.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="glass-panel" style={{ padding: '30px', textAlign: 'left' }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            color: 'var(--success)',
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}>
            <CheckCircle2 size={22} />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Progress Metrics</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Stay motivated with beautiful graphical SVG completions, overdue flags, and summary counts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
