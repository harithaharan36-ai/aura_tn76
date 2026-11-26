import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AboutAura() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-cream-alt)' }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {/* Photo-led side */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid var(--border-warm)',
                boxShadow: 'var(--shadow-warm)',
                backgroundColor: '#FAF5EE',
                padding: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src="/assets/aura-logo.png"
                alt="Aura — ஆரா Positive Vibes Only"
                style={{
                  width: '100%',
                  maxWidth: '320px',
                  height: 'auto',
                  objectFit: 'contain',
                }}
              />
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: '-1rem',
                right: '1rem',
                backgroundColor: 'var(--bg-maroon)',
                color: 'var(--text-cream)',
                padding: '0.75rem 1.25rem',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(42, 24, 16, 0.25)',
                fontSize: '0.85rem',
                fontWeight: 500,
              }}
            >
              Positive Vibes Only · Tenkasi
            </div>
          </div>

          {/* Story side */}
          <div>
            <span className="section-eyebrow">Our Story</span>
            <h2
              className="section-title-tamil"
              style={{ textAlign: 'left', marginBottom: '1rem' }}
            >
              அன்பால் உருவாகும் அழகான தருணங்கள்
            </h2>
            <p
              style={{
                fontSize: '1.02rem',
                color: 'var(--text-dark)',
                marginBottom: '1rem',
              }}
            >
              At <strong>Aura (ஆரா)</strong>, we believe every celebration—big or small—deserves a warm, welcoming touch. Based in Tenkasi, Tamil Nadu, we craft thoughtful wedding and event decorations, customized celebration plates, aarathi plates, return gifts, and traditional doll rentals.
            </p>
            <p
              className="tamil-sans"
              style={{
                fontSize: '0.96rem',
                color: 'var(--text-muted)',
                marginBottom: '1.5rem',
                lineHeight: 1.8,
              }}
            >
              உங்கள் குடும்ப விழாக்களில் மகிழ்ச்சியையும், அழகான நினைவுகளையும் சேர்க்கும் வகையில் ஒவ்வொரு படைப்பும் அன்போடும் நேர்த்தியோடும் உருவாக்கப்படுகிறது.
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.65rem 1rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-warm)',
                borderRadius: '8px',
                fontSize: '0.88rem',
                color: 'var(--bg-maroon)',
                fontWeight: 600,
              }}
            >
              <Sparkles size={16} />
              <span>Handcrafted with care for every occasion</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
