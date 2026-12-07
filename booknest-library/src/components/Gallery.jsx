import React, { useState } from 'react';
import { Camera, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/libraryData';

export default function Gallery() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-eyebrow">
            <Camera size={14} /> Inside BOOKNEST
          </span>
          <h2 className="section-title">Library Gallery</h2>
          <p className="section-subtitle">
            Step inside our sun-lit reading halls, mahogany bookshelves, collaborative study
            alcoves, and community reading circles.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className={`gallery-item ${item.wide ? 'wide' : ''}`}
              data-reveal="scale"
              style={{ transitionDelay: `${idx * 70}ms` }}
              role="button"
              tabIndex={0}
              onClick={() => setLightboxItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxItem(item);
                }
              }}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery-caption">
                <span>{item.category}</span>
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: 820, overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close image preview"
              onClick={() => setLightboxItem(null)}
            >
              <X size={18} />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              style={{ width: '100%', maxHeight: '72vh', objectFit: 'cover' }}
            />
            <div style={{ padding: '1.25rem 1.75rem', background: 'var(--navy)', color: '#fff' }}>
              <span
                style={{
                  color: 'var(--gold)',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  fontWeight: 600,
                }}
              >
                {lightboxItem.category}
              </span>
              <h4 style={{ color: '#fff', fontSize: '1.25rem', marginTop: '0.2rem' }}>
                {lightboxItem.title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
