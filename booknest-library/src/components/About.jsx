import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const FACILITIES = [
  'Silent Grand Reading Hall',
  'High-Speed Research Workstations',
  'Collaborative Seminar Rooms',
  'Rare Manuscript & Heritage Vault',
  'Dedicated Children’s Storytelling Nest',
  'Acoustic Individual Study Carrels',
];

export default function About({ hideLearnMore = false }) {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-images" data-reveal="left">
          <img
            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1100&q=80"
            alt="Grand interior of BOOKNEST Library with towering bookshelves"
            className="about-img-main"
          />
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=80"
            alt="Curated hardcover book stacks inside BOOKNEST"
            className="about-img-sub"
          />
          <img
            src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=700&q=80"
            alt="Warm reading lamps and study tables at BOOKNEST Library"
            className="about-img-sub"
          />

          <div className="about-badge-float">
            <strong>45,000+</strong>
            <span>Curated Titles</span>
          </div>
        </div>

        <div data-reveal="right">
          <span className="section-eyebrow">
            <Sparkles size={14} /> About Our Library
          </span>
          <h2 className="section-title" style={{ textAlign: 'left' }}>
            Welcome to BOOKNEST Library
          </h2>
          <p className="about-lead">
            BOOKNEST Library is a place where readers, students and knowledge seekers discover
            inspiration through books. We provide an engaging reading environment and resources to
            support lifelong learning.
          </p>

          <div className="mission-vision-grid">
            <div className="mv-card">
              <h4>
                <Target size={18} /> Our Mission
              </h4>
              <p>
                To foster intellectual curiosity, equitable access to knowledge, and a serene
                sanctuary where every reader can thrive.
              </p>
            </div>
            <div className="mv-card">
              <h4>
                <Eye size={18} /> Our Vision
              </h4>
              <p>
                To bridge timeless print scholarship with modern digital discovery for generations
                of thinkers and storytellers.
              </p>
            </div>
          </div>

          <h4 style={{ fontSize: '1.1rem', marginBottom: '0.9rem' }}>Our Library Facilities</h4>
          <div className="facilities-list">
            {FACILITIES.map((facility) => (
              <div key={facility} className="facility-item">
                <CheckCircle2 size={17} />
                <span>{facility}</span>
              </div>
            ))}
          </div>

          {!hideLearnMore && (
            <Link to="/about" className="btn btn-navy">
              Learn More <ArrowRight size={17} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
