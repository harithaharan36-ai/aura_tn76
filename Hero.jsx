import React from 'react';
import { ArrowDown, ChevronRight } from 'lucide-react';
import ToranamString from './ToranamString';

const LEFT_HERO_STRINGS = [
  { type: 'marigold', count: 14, delay: '0.1s', duration: '1.4s' },
  { type: 'white-samanthi', count: 12, delay: '0.22s', duration: '1.35s' },
  { type: 'jasmine', count: 11, delay: '0.35s', duration: '1.3s' },
  { type: 'marigold', count: 10, delay: '0.48s', duration: '1.25s' },
  { type: 'white-samanthi', count: 9, delay: '0.6s', duration: '1.2s' },
  { type: 'foliage', count: 8, delay: '0.72s', duration: '1.15s' },
];

const RIGHT_HERO_STRINGS = [
  { type: 'foliage', count: 8, delay: '0.72s', duration: '1.15s' },
  { type: 'white-samanthi', count: 9, delay: '0.6s', duration: '1.2s' },
  { type: 'marigold', count: 10, delay: '0.48s', duration: '1.25s' },
  { type: 'jasmine', count: 11, delay: '0.35s', duration: '1.3s' },
  { type: 'white-samanthi', count: 12, delay: '0.22s', duration: '1.35s' },
  { type: 'marigold', count: 14, delay: '0.1s', duration: '1.4s' },
];

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        backgroundImage: 'url(/assets/hero-entrance-clean.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        color: 'var(--text-cream)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6.5rem 1.25rem 3.5rem',
      }}
    >
      {/* Layer 1b: Soft warm vignette for text & logo contrast */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 48%, rgba(28, 14, 9, 0.58) 0%, rgba(24, 12, 7, 0.42) 55%, rgba(20, 10, 5, 0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Layer 2: Independent Flower Toranam Garlands (drop down one by one on load) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '74px',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          padding: '0 2vw',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          {LEFT_HERO_STRINGS.map((s, idx) => (
            <div
              key={`hl-${idx}`}
              className={idx >= 2 ? 'hero-mobile-hide' : ''}
              style={{
                animation: `toranamDrop ${s.duration} cubic-bezier(0.22, 1, 0.36, 1) ${s.delay} both`,
                transformOrigin: 'top center',
              }}
            >
              <div style={{ animation: `gentleSway 4.8s ease-in-out ${idx * 0.25}s infinite`, transformOrigin: 'top center' }}>
                <ToranamString type={s.type} count={s.count} hasTassel={s.hasTassel} />
              </div>
            </div>
          ))}
        </div>

        <div className="hero-center-garland" style={{ display: 'flex', gap: '12px' }}>
          <ToranamString type="foliage" count={3} />
          <ToranamString type="white-samanthi" count={2} />
          <ToranamString type="foliage" count={3} />
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {RIGHT_HERO_STRINGS.map((s, idx) => (
            <div
              key={`hr-${idx}`}
              className={idx < 4 ? 'hero-mobile-hide' : ''}
              style={{
                animation: `toranamDrop ${s.duration} cubic-bezier(0.22, 1, 0.36, 1) ${s.delay} both`,
                transformOrigin: 'top center',
              }}
            >
              <div style={{ animation: `gentleSway 4.9s ease-in-out ${idx * 0.22}s infinite`, transformOrigin: 'top center' }}>
                <ToranamString type={s.type} count={s.count} hasTassel={s.hasTassel} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Layers 3, 4, 5: Independent Logo, HTML Text & Single CTA */}
      <div
        className="container reveal-up"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '680px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Layer 3: Original Aura Logo */}
        <img
          src="/assets/aura-logo-front.png"
          alt="Aura — ஆரா Positive Vibes Only"
          style={{
            width: 'clamp(165px, 26vw, 240px)',
            height: 'auto',
            display: 'block',
            marginBottom: '1rem',
            filter: 'drop-shadow(0 8px 24px rgba(10, 5, 2, 0.55))',
          }}
        />

        {/* Layer 4: Selectable HTML Text */}
        <p
          style={{
            color: '#E8C27A',
            fontSize: '0.9rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontWeight: 600,
            margin: '0 0 0.65rem',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          Positive Vibes Only
        </p>

        {/* Ornamental Heart Divider */}
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            width: '200px',
            margin: '0 auto 0.85rem',
          }}
        >
          <span style={{ flex: 1, height: '1px', backgroundColor: 'rgba(232, 194, 122, 0.6)' }} />
          <span style={{ color: '#E8C27A', fontSize: '0.9rem' }}>♡</span>
          <span style={{ flex: 1, height: '1px', backgroundColor: 'rgba(232, 194, 122, 0.6)' }} />
        </div>

        <h1
          className="tamil-serif"
          style={{
            fontSize: 'clamp(1.5rem, 3.4vw, 2.35rem)',
            lineHeight: 1.45,
            color: '#FAF5EE',
            margin: '0 0 1.65rem',
            textShadow: '0 2px 14px rgba(0, 0, 0, 0.65)',
          }}
        >
          உங்கள் சிறப்பு தருணங்களுக்கு...
          <br />
          எங்கள் அழகான படைப்புகள்...
        </h1>

        {/* Layer 5: ONE Real Explore Our Creations Button */}
        <a
          href="#collections"
          className="btn-primary"
          style={{
            borderRadius: '999px',
            padding: '0.85rem 1.9rem',
            backgroundColor: '#5E2129',
            border: '1px solid rgba(232, 194, 122, 0.8)',
            color: '#FAF5EE',
            fontSize: '0.95rem',
            marginBottom: '1.75rem',
          }}
        >
          <span>Explore Our Creations</span>
          <ChevronRight size={17} />
        </a>

        {/* Subtle Scroll Indicator */}
        <a
          href="#celebrations"
          aria-label="Scroll to celebrations"
          style={{
            color: '#E8C27A',
            opacity: 0.85,
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            fontSize: '0.7rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          <span>Scroll</span>
          <ArrowDown size={15} style={{ marginTop: '0.15rem' }} />
        </a>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #home {
            min-height: auto !important;
            padding: 6.25rem 1rem 4.25rem !important;
          }
          .hero-center-garland,
          .hero-mobile-hide {
            display: none !important;
          }
          #home .toranam-string {
            transform: scale(0.68);
            transform-origin: top center;
          }
        }
      `}</style>
    </section>
  );
}
