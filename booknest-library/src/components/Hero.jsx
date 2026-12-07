import React from 'react';
import { Search, Compass, Sparkles, BookOpen, ShieldCheck, Globe } from 'lucide-react';

const PARTICLES = [
  { id: 1, left: '8%', top: '76%', size: 6, duration: '7.5s', delay: '0s' },
  { id: 2, left: '16%', top: '84%', size: 4, duration: '9s', delay: '1.2s' },
  { id: 3, left: '25%', top: '68%', size: 7, duration: '8.2s', delay: '2.1s' },
  { id: 4, left: '37%', top: '82%', size: 5, duration: '6.8s', delay: '0.6s' },
  { id: 5, left: '49%', top: '72%', size: 8, duration: '9.6s', delay: '1.8s' },
  { id: 6, left: '58%', top: '86%', size: 4, duration: '7.2s', delay: '2.9s' },
  { id: 7, left: '66%', top: '74%', size: 6, duration: '8.5s', delay: '0.4s' },
  { id: 8, left: '75%', top: '88%', size: 5, duration: '7.8s', delay: '1.5s' },
  { id: 9, left: '84%', top: '70%', size: 7, duration: '9.1s', delay: '2.4s' },
  { id: 10, left: '92%', top: '80%', size: 5, duration: '6.9s', delay: '0.9s' },
  { id: 11, left: '43%', top: '60%', size: 4, duration: '8.8s', delay: '3.2s' },
  { id: 12, left: '79%', top: '58%', size: 6, duration: '7.4s', delay: '2.7s' },
];

export default function Hero({ onSearchBooks, onExploreLibrary }) {
  const scrollToSection = (id, callback) => {
    if (callback) {
      callback();
      return;
    }
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="gold-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="container hero-grid">
        <div className="animate-fade-up">
          <div className="hero-badge">
            <Sparkles size={14} />
            BOOKNEST Academic &amp; Community Library
          </div>

          <h1 className="hero-title">
            Where Knowledge Meets <span>Imagination</span>
          </h1>

          <p className="hero-subtitle">
            Discover a World of Books, Knowledge and Endless Possibilities.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => scrollToSection('books', onSearchBooks)}
            >
              <Search size={18} />
              Search Books
            </button>

            <button
              type="button"
              className="btn btn-outline-gold"
              onClick={() => scrollToSection('about', onExploreLibrary)}
            >
              <Compass size={18} />
              Explore Library
            </button>
          </div>

          <div className="hero-highlights">
            <div className="hero-highlight-item">
              <BookOpen size={18} />
              <span>45,000+ Curated Volumes</span>
            </div>
            <div className="hero-highlight-item">
              <Globe size={18} />
              <span>24/7 Digital Archive</span>
            </div>
            <div className="hero-highlight-item">
              <ShieldCheck size={18} />
              <span>Quiet Study Sanctuaries</span>
            </div>
          </div>
        </div>

        <div className="hero-emblem-card">
          <div className="hero-logo-frame">
            <img
              src="/images/booknest-logo.png"
              alt="BOOKNEST Library — Where Knowledge Meets Imagination"
              className="hero-logo-img"
            />
          </div>
          <p className="hero-emblem-caption">Est. Heritage Sanctuary of Learning</p>
          <p className="hero-emblem-meta">
            Open Daily • Curated Print &amp; Digital Collections • Scholar &amp; Youth Wings
          </p>
        </div>
      </div>
    </section>
  );
}
