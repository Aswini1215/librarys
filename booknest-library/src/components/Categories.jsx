import React from 'react';
import {
  BookOpen,
  Atom,
  Cpu,
  Landmark,
  Feather,
  UserCheck,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { CATEGORIES_DATA } from '../data/libraryData';

const CATEGORY_ICONS = {
  fiction: BookOpen,
  science: Atom,
  technology: Cpu,
  history: Landmark,
  literature: Feather,
  biography: UserCheck,
  education: GraduationCap,
  childrens: Sparkles,
};

export default function Categories({ onExploreCategory }) {
  return (
    <section id="categories" className="section categories-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-eyebrow">
            <Compass size={14} /> Curated Wings
          </span>
          <h2 className="section-title">Explore Book Categories</h2>
          <p className="section-subtitle">
            Browse eight thoughtfully curated disciplines crafted to inspire researchers, lifelong
            learners, and young readers alike.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="categories-grid">
          {CATEGORIES_DATA.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || BookOpen;
            return (
              <article
                key={category.id}
                className="category-card"
                data-reveal="scale"
                style={{ transitionDelay: `${idx * 65}ms` }}
              >
                <img
                  src={category.image}
                  alt={`${category.name} books wing`}
                  className="category-bg-img"
                  loading="lazy"
                />
                <div className="category-overlay" />
                <div className="category-content">
                  <div className="category-icon-box">
                    <Icon size={22} />
                  </div>
                  <h3>{category.name}</h3>
                  <p className="category-meta">{category.count}</p>
                  <button
                    type="button"
                    className="category-explore-btn"
                    onClick={() => onExploreCategory?.(category.name)}
                  >
                    Explore <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
