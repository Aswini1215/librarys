import React, { useEffect } from 'react';
import About from '../components/About';
import Statistics from '../components/Statistics';
import Features from '../components/Features';
import Gallery from '../components/Gallery';

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--gold-light)' }}>
            Our Heritage &amp; Mission
          </span>
          <h1>About BOOKNEST Library</h1>
          <p>
            Where Knowledge Meets Imagination — discover our reading spaces, archival heritage,
            and dedication to lifelong scholarship.
          </p>
        </div>
      </section>

      <About hideLearnMore />
      <Statistics />
      <Features />
      <Gallery />
    </main>
  );
}
