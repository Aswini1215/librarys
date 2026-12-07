import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Books from './pages/Books';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Admin from './pages/Admin';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';
import './App.css';

function mapUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Reader',
  };
}

function ScrollEffects() {
  const { pathname } = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = window.scrollY;
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrolled / docHeight) * 100) : 0);
      setShowTopBtn(scrolled > 420);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <button
        type="button"
        className={`back-to-top-btn ${showTopBtn ? 'visible' : ''}`}
        aria-label="Scroll back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}

export default function App() {
  const [memberUser, setMemberUser] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setMemberUser(mapUser(data?.session?.user));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setMemberUser(mapUser(session?.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setMemberUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <ScrollEffects />
        <Navbar
          memberUser={memberUser}
          onLoginSuccess={(user) => setMemberUser(user)}
          onLogout={handleLogout}
        />

        <Routes>
          <Route path="/" element={<Home memberUser={memberUser} />} />
          <Route path="/books" element={<Books memberUser={memberUser} />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route
            path="/admin"
            element={
              <Admin memberUser={memberUser} onLoginSuccess={(user) => setMemberUser(user)} />
            }
          />
          <Route path="*" element={<Home memberUser={memberUser} />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
