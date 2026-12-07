import React from 'react';
import {
  Library,
  BookMarked,
  Laptop,
  Award,
  Headphones,
  Sparkles,
} from 'lucide-react';

const LIBRARY_FEATURES = [
  {
    id: 'collection',
    title: 'Vast Book Collection',
    description:
      'Over 45,000 meticulously curated print volumes spanning global literature, science, and archives.',
    icon: Library,
  },
  {
    id: 'study',
    title: 'Study Resources',
    description:
      'Ergonomic silent reading halls, citation guides, and reserved seminar tables for deep focus.',
    icon: BookMarked,
  },
  {
    id: 'digital',
    title: 'Digital Library Access',
    description:
      '24/7 cloud access to academic journals, e-books, audiobooks, and peer-reviewed repositories.',
    icon: Laptop,
  },
  {
    id: 'membership',
    title: 'Membership Benefits',
    description:
      'Flexible borrowing limits, home delivery options, priority reservations, and literary events.',
    icon: Award,
  },
  {
    id: 'support',
    title: 'Reader Support',
    description:
      'Dedicated reference librarians guiding research inquiries, reading lists, and archival requests.',
    icon: Headphones,
  },
];

export default function Features() {
  return (
    <section className="section features-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-eyebrow">
            <Sparkles size={14} /> Why BOOKNEST
          </span>
          <h2 className="section-title">Designed for Thoughtful Reading</h2>
          <p className="section-subtitle">
            Every corner of BOOKNEST Library combines classical scholarship with modern convenience.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="features-grid">
          {LIBRARY_FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.id}
                className="feature-card"
                data-reveal
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <div className="feature-icon">
                  <Icon size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
