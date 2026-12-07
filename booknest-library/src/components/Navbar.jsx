import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  UserCheck,
  LogIn,
  CheckCircle2,
  AlertCircle,
  Shield,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const NAV_ITEMS = [
  { label: 'Home', path: '/', sectionId: 'home' },
  { label: 'About Us', path: '/about', sectionId: 'about' },
  { label: 'Books Collection', path: '/books', sectionId: 'books' },
  { label: 'Categories', path: '/', sectionId: 'categories' },
  { label: 'Membership', path: '/', sectionId: 'membership' },
  { label: 'Contact Us', path: '/contact', sectionId: 'contact' },
];

export default function Navbar({ memberUser, onLoginSuccess, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [formState, setFormState] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const [authError, setAuthError] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (item) => {
    setMobileOpen(false);

    if (item.label === 'Categories' || item.label === 'Membership') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(item.sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const el = document.getElementById(item.sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (item.path === location.pathname && item.sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(item.path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAuthMessage('');
    setAuthError('');

    try {
      const email = formState.email.trim();
      const password = formState.password;
      const fullName = formState.name.trim() || email.split('@')[0] || 'Reader';

      if (isSupabaseConfigured && supabase) {
        if (authMode === 'register') {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { full_name: fullName },
            },
          });
          if (error) throw error;

          if (data.session) {
            onLoginSuccess?.({ name: fullName, email, id: data.user?.id });
            setAuthMessage(`Welcome to BOOKNEST, ${fullName}! Your library account is active.`);
          } else {
            setAuthMessage(
              `Account created for ${email}! Please check your email inbox to confirm if confirmation is enabled.`
            );
          }
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;

          const resolvedName =
            data.user?.user_metadata?.full_name || email.split('@')[0] || 'Reader';
          onLoginSuccess?.({ name: resolvedName, email, id: data.user?.id });
          setAuthMessage(`Welcome back, ${resolvedName}!`);
        }
      } else {
        onLoginSuccess?.({ name: fullName, email });
        setAuthMessage(`Welcome, ${fullName}!`);
      }

      setTimeout(() => {
        setAuthModalOpen(false);
        setAuthMessage('');
        setFormState({ name: '', email: '', password: '' });
      }, 1200);
    } catch (err) {
      setAuthError(err?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="navbar-brand" aria-label="BOOKNEST Library Home">
            <img
              src="/images/booknest-logo.png"
              alt="BOOKNEST Library Official Logo"
              className="navbar-logo-img"
            />
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="navbar-links">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.label !== 'Categories' &&
                  item.label !== 'Membership' &&
                  location.pathname === item.path;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      style={{ background: 'none', border: 'none' }}
                      onClick={() => handleNavClick(item)}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar-actions">
            <Link
              to="/admin"
              className={`btn btn-outline-gold nav-auth-btn ${
                location.pathname === '/admin' ? 'active-admin-pill' : ''
              }`}
              title="Open BOOKNEST Admin Panel"
            >
              <Shield size={15} />
              Admin
            </Link>

            {memberUser ? (
              <button
                type="button"
                className="btn btn-gold nav-auth-btn"
                onClick={onLogout}
                title="Click to sign out"
              >
                <UserCheck size={16} />
                {memberUser.name}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-gold nav-auth-btn"
                onClick={() => {
                  setAuthError('');
                  setAuthMessage('');
                  setAuthMode('login');
                  setAuthModalOpen(true);
                }}
              >
                <LogIn size={16} />
                Login / Register
              </button>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.label !== 'Categories' &&
                item.label !== 'Membership' &&
                location.pathname === item.path;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                    style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none' }}
                    onClick={() => handleNavClick(item)}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <li>
              <Link
                to="/admin"
                className={`mobile-nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
              >
                Admin Panel
              </Link>
            </li>
          </ul>
          {memberUser ? (
            <button
              type="button"
              className="btn btn-outline-gold"
              style={{ width: '100%' }}
              onClick={onLogout}
            >
              <UserCheck size={16} /> Signed in as {memberUser.name} (Sign Out)
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-gold"
              style={{ width: '100%' }}
              onClick={() => {
                setMobileOpen(false);
                setAuthError('');
                setAuthMessage('');
                setAuthModalOpen(true);
              }}
            >
              <LogIn size={16} /> Login / Register
            </button>
          )}
        </div>
      </header>

      {authModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Member Login and Registration"
          onClick={() => setAuthModalOpen(false)}
        >
          <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setAuthModalOpen(false)}
            >
              <X size={18} />
            </button>

            <h3 style={{ fontSize: '1.65rem', marginBottom: '0.35rem' }}>
              BOOKNEST Member Portal
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: '1.25rem' }}>
              Sign in or register your BOOKNEST reader account with Supabase Auth.
            </p>

            <div className="auth-tabs">
              <button
                type="button"
                className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
                onClick={() => {
                  setAuthError('');
                  setAuthMessage('');
                  setAuthMode('login');
                }}
              >
                Login
              </button>
              <button
                type="button"
                className={`auth-tab ${authMode === 'register' ? 'active' : ''}`}
                onClick={() => {
                  setAuthError('');
                  setAuthMessage('');
                  setAuthMode('register');
                }}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} style={{ display: 'grid', gap: '1rem' }}>
              {authMode === 'register' && (
                <div className="form-group">
                  <label htmlFor="auth-name">Full Name</label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    className="form-control"
                    placeholder="e.g. Sophia Bennett"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="auth-email">Email Address</label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  className="form-control"
                  placeholder="reader@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="auth-password">Password</label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  className="form-control"
                  placeholder="Minimum 6 characters"
                  value={formState.password}
                  onChange={(e) => setFormState({ ...formState, password: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting
                  ? 'Please wait...'
                  : authMode === 'login'
                  ? 'Sign In to BOOKNEST'
                  : 'Create Library Account'}
              </button>

              {authMessage && (
                <div className="form-success-banner">
                  <CheckCircle2 size={18} />
                  <span>{authMessage}</span>
                </div>
              )}

              {authError && (
                <div className="form-error-banner">
                  <AlertCircle size={18} />
                  <span>{authError}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
