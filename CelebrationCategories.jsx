import React from 'react';
import { CELEBRATION_CATEGORIES } from '../data/auraData';

export default function CelebrationCategories() {
  return (
    <section
      id="celebrations"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-cream)' }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Celebration Occasions</span>
          <h2 className="section-title-tamil">
            உங்கள் கொண்டாட்டம், எங்கள் கைவண்ணம்
          </h2>
          <p className="section-subtitle">
            Every occasion deserves its own special touch.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem 2.5rem',
          }}
        >
          {CELEBRATION_CATEGORIES.map((cat, idx) => (
            <a
              key={cat.id}
              href="#collections"
              className="editorial-occasion-item"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                paddingBottom: '1.35rem',
                borderBottom: '1px solid var(--border-warm)',
                transition: 'border-color 0.2s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.12em',
                    fontWeight: 600,
                  }}
                >
                  0{idx + 1}
                </span>
                <span
                  className="tamil-sans"
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--bg-maroon)',
                    fontWeight: 600,
                  }}
                >
                  {cat.tamilTitle}
                </span>
              </div>

              <h3
                style={{
                  fontSize: '1.35rem',
                  color: 'var(--text-dark)',
                  marginTop: '0.15rem',
                }}
              >
                {cat.title}
              </h3>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.92rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.6,
                }}
              >
                {cat.description}
              </p>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .editorial-occasion-item:hover {
          border-bottom-color: var(--bg-maroon) !important;
        }
      `}</style>
    </section>
  );
}
