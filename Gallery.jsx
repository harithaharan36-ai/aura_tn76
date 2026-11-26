import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Flower2, MessageCircle, X } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS, buildWhatsAppUrl } from '../data/auraData';

export default function Gallery({ activeFilter, onFilterChange }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const prevItem = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const nextItem = () => {
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-cream)' }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Showcase</span>
          <h2 className="section-title-tamil">
            எங்கள் வேலைப்பாடுகளின் தொகுப்பு
          </h2>
          <p className="section-subtitle">
            Real celebration details &amp; handcrafted arrangements
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Gallery category filters"
          className="gallery-filter-bar"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.6rem',
            marginBottom: '2.5rem',
          }}
        >
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onFilterChange(filter);
                  setLightboxIndex(null);
                }}
                style={{
                  padding: '0.5rem 1.15rem',
                  borderRadius: '999px',
                  border: isActive
                    ? '1px solid var(--bg-maroon)'
                    : '1px solid var(--border-warm)',
                  backgroundColor: isActive ? 'var(--bg-maroon)' : '#FFFFFF',
                  color: isActive ? 'var(--text-cream)' : 'var(--text-dark)',
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Editorial Staggered Grid */}
        <div
          className="gallery-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '1.35rem',
            alignItems: 'start',
          }}
        >
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(idx)}
              className="gallery-card"
              style={{
                padding: 0,
                border: '1px solid var(--border-warm)',
                borderRadius: '10px',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                textAlign: 'left',
                boxShadow: '0 4px 16px rgba(42, 24, 16, 0.05)',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              }}
            >
              <div
                style={{
                  height: item.tall ? '310px' : '230px',
                  overflow: 'hidden',
                  backgroundColor: '#EFE4D6',
                  position: 'relative',
                }}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="gallery-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.45s ease',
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
                      padding: '1.5rem',
                      textAlign: 'center',
                      background:
                        'linear-gradient(145deg, #F7EFE4 0%, #EADAC5 100%)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Flower2 size={32} color="var(--gold-antique)" style={{ marginBottom: '0.5rem' }} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>
                      {item.caption}
                    </span>
                  </div>
                )}
              </div>

              <div style={{ padding: '1rem 1.15rem' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--gold-antique)',
                    fontWeight: 600,
                  }}
                >
                  {item.category}
                </span>
                <h3
                  style={{
                    fontSize: '1.15rem',
                    color: 'var(--text-dark)',
                    marginTop: '0.2rem',
                  }}
                >
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'rgba(22, 11, 7, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
          onClick={closeLightbox}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '820px',
              width: '100%',
              backgroundColor: 'var(--bg-cream)',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={closeLightbox}
              style={{
                position: 'absolute',
                top: '0.85rem',
                right: '0.85rem',
                zIndex: 5,
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: 'rgba(42, 24, 16, 0.8)',
                color: '#FAF5EE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                maxHeight: '65vh',
                backgroundColor: '#2A1810',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {currentItem.image ? (
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  style={{
                    maxHeight: '65vh',
                    width: 'auto',
                    maxWidth: '100%',
                    objectFit: 'contain',
                  }}
                />
              ) : (
                <div
                  style={{
                    padding: '4rem 2rem',
                    textAlign: 'center',
                    color: 'var(--text-cream-soft)',
                  }}
                >
                  <Flower2 size={42} color="var(--amber-soft)" style={{ margin: '0 auto 0.75rem' }} />
                  <p style={{ margin: 0 }}>{currentItem.caption}</p>
                </div>
              )}
            </div>

            <div
              style={{
                padding: '1.25rem 1.5rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--gold-antique)',
                    fontWeight: 600,
                  }}
                >
                  {currentItem.category}
                </span>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-dark)' }}>
                  {currentItem.title}
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={prevItem}
                  className="btn-outline-dark"
                  style={{ padding: '0.5rem 0.7rem' }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={nextItem}
                  className="btn-outline-dark"
                  style={{ padding: '0.5rem 0.7rem' }}
                >
                  <ChevronRight size={18} />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Aura.Tn76! I am interested in "${currentItem.title}" from your gallery.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem' }}
                >
                  <MessageCircle size={15} />
                  <span>Enquire</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .gallery-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-warm) !important;
        }
        .gallery-card:hover .gallery-img {
          transform: scale(1.04);
        }
        @media (max-width: 640px) {
          .gallery-filter-bar {
            flex-wrap: nowrap !important;
            justify-content: flex-start !important;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            padding-bottom: 0.4rem;
          }
          .gallery-filter-bar::-webkit-scrollbar {
            display: none;
          }
          .gallery-filter-bar button {
            flex-shrink: 0;
          }
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.75rem !important;
          }
          .gallery-grid .gallery-card > div:first-child {
            height: 155px !important;
          }
          .gallery-grid .gallery-card h3 {
            font-size: 0.95rem !important;
          }
        }
      `}</style>
    </section>
  );
}
