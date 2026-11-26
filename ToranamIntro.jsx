import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import ToranamString from './ToranamString';

const LEFT_STRINGS = [
  { type: 'marigold', count: 18, hasTassel: true, depth: 'foreground', z: '22px', delay: '0.22s', duration: '1.65s', swingStart: '-2.6deg', swingMid: '2.1deg', swingEnd: '-1deg', swingDamped: '0.4deg' },
  { type: 'marigold', count: 15, hasTassel: false, depth: 'mid', z: '0px', delay: '0.36s', duration: '1.52s', swingStart: '2.1deg', swingMid: '-1.8deg', swingEnd: '0.8deg', swingDamped: '-0.3deg' },
  { type: 'jasmine', count: 14, hasTassel: false, depth: 'background', z: '-28px', delay: '0.49s', duration: '1.46s', swingStart: '-1.8deg', swingMid: '1.5deg', swingEnd: '-0.7deg', swingDamped: '0.3deg' },
  { type: 'foliage', count: 11, hasTassel: false, depth: 'background', z: '-24px', delay: '0.58s', duration: '1.38s', swingStart: '1.5deg', swingMid: '-1.2deg', swingEnd: '0.6deg', swingDamped: '-0.25deg' },
  { type: 'marigold', count: 12, hasTassel: true, depth: 'foreground', z: '18px', delay: '0.67s', duration: '1.44s', swingStart: '-2.2deg', swingMid: '1.7deg', swingEnd: '-0.8deg', swingDamped: '0.35deg' },
];

const RIGHT_STRINGS = [
  { type: 'marigold', count: 12, hasTassel: true, depth: 'foreground', z: '18px', delay: '0.62s', duration: '1.46s', swingStart: '2.2deg', swingMid: '-1.7deg', swingEnd: '0.8deg', swingDamped: '-0.35deg' },
  { type: 'foliage', count: 11, hasTassel: false, depth: 'background', z: '-24px', delay: '0.52s', duration: '1.38s', swingStart: '-1.5deg', swingMid: '1.2deg', swingEnd: '-0.6deg', swingDamped: '0.25deg' },
  { type: 'jasmine', count: 15, hasTassel: false, depth: 'background', z: '-28px', delay: '0.44s', duration: '1.5s', swingStart: '1.8deg', swingMid: '-1.5deg', swingEnd: '0.7deg', swingDamped: '-0.3deg' },
  { type: 'marigold', count: 16, hasTassel: false, depth: 'mid', z: '0px', delay: '0.31s', duration: '1.58s', swingStart: '-2.1deg', swingMid: '1.8deg', swingEnd: '-0.8deg', swingDamped: '0.3deg' },
  { type: 'marigold', count: 18, hasTassel: true, depth: 'foreground', z: '22px', delay: '0.18s', duration: '1.72s', swingStart: '2.6deg', swingMid: '-2.1deg', swingEnd: '1deg', swingDamped: '-0.4deg' },
];

const CENTER_SWAG_STRINGS = [
  { type: 'marigold', count: 6, depth: 'mid', z: '4px', delay: '0.72s', duration: '1.22s' },
  { type: 'jasmine', count: 5, depth: 'background', z: '-18px', delay: '0.81s', duration: '1.16s' },
  { type: 'foliage', count: 4, depth: 'background', z: '-20px', delay: '0.88s', duration: '1.12s' },
  { type: 'jasmine', count: 5, depth: 'background', z: '-18px', delay: '0.77s', duration: '1.16s' },
  { type: 'marigold', count: 6, depth: 'mid', z: '4px', delay: '0.69s', duration: '1.22s' },
];

const PETALS = [
  { left: '16%', delay: '2.25s', duration: '4.1s', drift: '26px', color: '#F4B400' },
  { left: '35%', delay: '2.55s', duration: '4.6s', drift: '-20px', color: '#FAF5EA' },
  { left: '53%', delay: '2.35s', duration: '4.4s', drift: '18px', color: '#FFD645' },
  { left: '70%', delay: '2.75s', duration: '4.0s', drift: '-28px', color: '#F4B400' },
  { left: '84%', delay: '2.45s', duration: '4.5s', drift: '22px', color: '#FAF5EA' },
];

export default function ToranamIntro({ onComplete }) {
  const [phase, setPhase] = useState('dark'); // dark -> descend -> reveal -> exit

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setPhase('descend'), 320);
    const t2 = setTimeout(() => setPhase('reveal'), 2250);
    const t3 = setTimeout(() => setPhase('exit'), 4150);
    const t4 = setTimeout(() => onComplete(), 4750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      role="dialog"
      aria-label="Aura celebration entrance animation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#160B07',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: phase === 'exit' ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: phase === 'exit' ? 'none' : 'auto',
      }}
    >
      {/* Phase 1: Soft warm amber room light */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 22%, rgba(232, 168, 73, 0.25) 0%, rgba(94, 33, 41, 0.18) 42%, rgba(22, 11, 7, 0.96) 80%)',
          opacity: phase === 'dark' ? 0.15 : 1,
          transition: 'opacity 1.3s ease',
        }}
      />

      {/* Phase 2 & 3: 3D Perspective Toranam Stage */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          perspective: '1100px',
          transformStyle: 'preserve-3d',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          padding: '0 2vw',
          pointerEvents: 'none',
        }}
      >
        {/* Left side strings */}
        <div style={{ display: 'flex', gap: 'clamp(4px, 1vw, 12px)', alignItems: 'flex-start', transformStyle: 'preserve-3d' }}>
          {LEFT_STRINGS.map((s, idx) => (
            <div
              key={`l-${idx}`}
              style={{
                animation:
                  phase !== 'dark'
                    ? `toranamDrop ${s.duration} cubic-bezier(0.22, 1, 0.36, 1) ${s.delay} both`
                    : 'none',
                '--z-depth': s.z,
                '--swing-start': s.swingStart,
                '--swing-mid': s.swingMid,
                '--swing-end': s.swingEnd,
                '--swing-damped': s.swingDamped,
              }}
            >
              <div
                style={{
                  animation:
                    phase === 'reveal' || phase === 'exit'
                      ? `gentleSway 4.3s ease-in-out ${idx * 0.22}s infinite`
                      : 'none',
                  transformOrigin: 'top center',
                }}
              >
                <ToranamString
                  type={s.type}
                  count={s.count}
                  hasTassel={s.hasTassel}
                  depthLayer={s.depth}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Center shorter swag strings */}
        <div
          style={{
            display: 'flex',
            gap: 'clamp(6px, 1.5vw, 18px)',
            alignItems: 'flex-start',
            transformStyle: 'preserve-3d',
          }}
        >
          {CENTER_SWAG_STRINGS.map((s, idx) => (
            <div
              key={`c-${idx}`}
              style={{
                animation:
                  phase !== 'dark'
                    ? `toranamDrop ${s.duration} cubic-bezier(0.22, 1, 0.36, 1) ${s.delay} both`
                    : 'none',
                '--z-depth': s.z,
                '--swing-start': '-1.2deg',
                '--swing-mid': '1deg',
                '--swing-end': '-0.5deg',
                '--swing-damped': '0.2deg',
              }}
            >
              <ToranamString type={s.type} count={s.count} depthLayer={s.depth} />
            </div>
          ))}
        </div>

        {/* Right side strings */}
        <div style={{ display: 'flex', gap: 'clamp(4px, 1vw, 12px)', alignItems: 'flex-start', transformStyle: 'preserve-3d' }}>
          {RIGHT_STRINGS.map((s, idx) => (
            <div
              key={`r-${idx}`}
              style={{
                animation:
                  phase !== 'dark'
                    ? `toranamDrop ${s.duration} cubic-bezier(0.22, 1, 0.36, 1) ${s.delay} both`
                    : 'none',
                '--z-depth': s.z,
                '--swing-start': s.swingStart,
                '--swing-mid': s.swingMid,
                '--swing-end': s.swingEnd,
                '--swing-damped': s.swingDamped,
              }}
            >
              <div
                style={{
                  animation:
                    phase === 'reveal' || phase === 'exit'
                      ? `gentleSway 4.5s ease-in-out ${idx * 0.2}s infinite`
                      : 'none',
                  transformOrigin: 'top center',
                }}
              >
                <ToranamString
                  type={s.type}
                  count={s.count}
                  hasTassel={s.hasTassel}
                  depthLayer={s.depth}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle falling flower petals */}
      {phase !== 'dark' &&
        PETALS.map((p, idx) => (
          <div
            key={idx}
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: p.left,
              width: '10px',
              height: '14px',
              borderRadius: '60% 40% 70% 30%',
              backgroundColor: p.color,
              opacity: 0,
              '--drift-x': p.drift,
              animation: `petalFall ${p.duration} linear ${p.delay} infinite`,
              pointerEvents: 'none',
            }}
          />
        ))}

      {/* Phase 4: Aura Logo, Tamil Headline, Supporting Text & Main CTA */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '1.5rem',
          maxWidth: '560px',
          opacity: phase === 'reveal' || phase === 'exit' ? 1 : 0,
          transform: phase === 'reveal' || phase === 'exit' ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.85s ease, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(250, 245, 238, 0.96)',
            padding: '1.15rem 1.6rem',
            borderRadius: '14px',
            display: 'inline-block',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
            marginBottom: '1.15rem',
          }}
        >
          <img
            src="/assets/aura-logo.png"
            alt="Aura — ஆரா Positive Vibes Only"
            style={{
              width: 'clamp(145px, 26vw, 210px)',
              height: 'auto',
              margin: '0 auto',
            }}
          />
        </div>
        <p
          className="tamil-serif"
          style={{
            color: '#FAF5EE',
            fontSize: 'clamp(1.1rem, 2.5vw, 1.45rem)',
            margin: '0 0 0.4rem',
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}
        >
          உங்கள் சிறப்பு தருணங்களுக்கு... எங்கள் அழகான படைப்புகள்...
        </p>
        <p
          style={{
            color: '#E8A849',
            fontSize: '0.84rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            margin: '0 0 1.25rem',
          }}
        >
          Positive Vibes Only · Tenkasi
        </p>
        <button
          type="button"
          onClick={onComplete}
          className="btn-primary"
          style={{ padding: '0.7rem 1.4rem', fontSize: '0.88rem' }}
        >
          <Sparkles size={15} />
          <span>Explore Our Creations</span>
        </button>
      </div>

      {/* Visible Skip Intro button */}
      <button
        type="button"
        onClick={onComplete}
        style={{
          position: 'absolute',
          bottom: '1.75rem',
          right: '1.75rem',
          zIndex: 10,
          backgroundColor: 'rgba(250, 245, 238, 0.12)',
          color: '#FAF5EE',
          border: '1px solid rgba(250, 245, 238, 0.35)',
          padding: '0.5rem 1.1rem',
          borderRadius: '999px',
          fontSize: '0.82rem',
          fontWeight: 500,
          backdropFilter: 'blur(4px)',
        }}
      >
        Skip Intro →
      </button>
    </div>
  );
}
