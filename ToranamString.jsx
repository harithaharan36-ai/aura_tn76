import React from 'react';

/**
 * Renders a single vertical flower string (marigold, jasmine, or foliage)
 * with realistic organic size variations, visible hanging thread/gaps,
 * multi-layered ruffled petals, and optional floral bell tassel.
 */
export default function ToranamString({
  type = 'marigold', // 'marigold' | 'white-samanthi' | 'jasmine' | 'foliage'
  count = 14,
  depthLayer = 'mid', // 'foreground' | 'mid' | 'background'
  className = '',
  style = {},
}) {
  const items = Array.from({ length: count });

  const depthFilter =
    depthLayer === 'background'
      ? 'blur(1.1px) drop-shadow(0 4px 8px rgba(15, 7, 3, 0.35))'
      : depthLayer === 'foreground'
      ? 'drop-shadow(0 10px 16px rgba(15, 7, 3, 0.55))'
      : 'drop-shadow(0 6px 12px rgba(15, 7, 3, 0.45))';

  return (
    <div
      className={`toranam-string ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transformOrigin: 'top center',
        filter: depthFilter,
        opacity: depthLayer === 'background' ? 0.86 : 1,
        ...style,
      }}
    >
      {/* Top hanging cord */}
      <div
        style={{
          width: '2px',
          height: '14px',
          background: 'linear-gradient(to bottom, #3b5328, #5c7a3e)',
        }}
      />

      {items.map((_, idx) => {
        // Organic variation per cluster
        const sizeScale = 0.9 + ((idx * 7) % 5) * 0.045;
        const jitterRot = ((idx * 13) % 9) - 4;
        const gapPx = idx % 4 === 0 ? '2px' : '-3px';

        if (type === 'marigold') {
          return (
            <div
              key={idx}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginTop: idx === 0 ? 0 : '-7px',
              }}
            >
              <img
                src="/assets/samanthi-flower.png"
                alt=""
                aria-hidden="true"
                style={{
                  width: `${Math.round(28 * sizeScale)}px`,
                  height: `${Math.round(28 * sizeScale)}px`,
                  objectFit: 'contain',
                  transform: `rotate(${jitterRot * 6}deg)`,
                  display: 'block',
                  pointerEvents: 'none',
                }}
              />
            </div>
          );
        }

        if (type === 'white-samanthi') {
          return (
            <div
              key={idx}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginTop: idx === 0 ? 0 : '-7px',
              }}
            >
              <img
                src="/assets/white-samanthi-flower.png"
                alt=""
                aria-hidden="true"
                style={{
                  width: `${Math.round(28 * sizeScale)}px`,
                  height: `${Math.round(28 * sizeScale)}px`,
                  objectFit: 'contain',
                  transform: `rotate(${jitterRot * 6}deg)`,
                  display: 'block',
                  pointerEvents: 'none',
                }}
              />
            </div>
          );
        }

        if (type === 'jasmine') {
          return (
            <svg
              key={idx}
              width="22"
              height="17"
              viewBox="0 0 22 17"
              style={{
                marginTop: idx === 0 ? 0 : '-2px',
                transform: `scale(${0.92 + ((idx * 3) % 4) * 0.04}) rotate(${jitterRot * 0.6}deg)`,
              }}
              aria-hidden="true"
            >
              {/* Green floral stem */}
              <rect x="10" y="0" width="2" height="17" fill="#466931" />
              {/* Off-white jasmine buds */}
              <ellipse cx="6.2" cy="8.5" rx="4.8" ry="2.5" transform="rotate(-24 6.2 8.5)" fill="#FAF5EA" />
              <ellipse cx="15.8" cy="8.5" rx="4.8" ry="2.5" transform="rotate(24 15.8 8.5)" fill="#F1E7D4" />
              <circle cx="11" cy="7.5" r="2.3" fill="#FFFDF8" />
            </svg>
          );
        }

        return (
          <svg
            key={idx}
            width="24"
            height="17"
            viewBox="0 0 24 17"
            style={{
              marginTop: idx === 0 ? 0 : '-3px',
              transform: `rotate(${jitterRot * 0.5}deg)`,
            }}
            aria-hidden="true"
          >
            <path d="M12 2 Q20 6 17 15 Q12 10.5 12 2 Z" fill="#325A28" />
            <path d="M12 2 Q4 6 7 15 Q12 10.5 12 2 Z" fill="#437035" />
          </svg>
        );
      })}

    </div>
  );
}
