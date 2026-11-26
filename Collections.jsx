import React from 'react';
import { Flower } from 'lucide-react';
import { COLLECTIONS } from '../data/auraData';

export default function Collections({ onSelectCategory }) {
  const handleCardClick = (filterKey) => {
    onSelectCategory(filterKey);
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="collections"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-cream-alt)' }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Our Creations</span>
          <h2 className="section-title-tamil">
            எங்கள் சிறப்பான படைப்புகள்
          </h2>
          <p className="section-subtitle">
            Handcrafted celebration essentials &amp; rentals in Tenkasi
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {COLLECTIONS.map((item) => (
            <article
              key={item.id}
              onClick={() => handleCardClick(item.filterKey)}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1px solid var(--border-warm)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 2px 10px rgba(42, 24, 16, 0.04)',
                cursor: 'pointer',
              }}
            >
              {/* Image or Illustrative Placeholder */}
              <div
                style={{
                  height: '220px',
                  backgroundColor: '#EFE4D6',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '1.25rem',
                      textAlign: 'center',
                      backgroundColor: '#EDE3D5',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Flower size={34} color="var(--gold-antique)" style={{ marginBottom: '0.6rem' }} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>
                      {item.placeholderLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  gap: '0.65rem',
                }}
              >
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-dark)' }}>
                  {item.title}
                </h3>
                <p
                  className="tamil-sans"
                  style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    color: 'var(--text-muted)',
                    flex: 1,
                  }}
                >
                  {item.tamilDesc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          #collections .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
