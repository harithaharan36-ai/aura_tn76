import React, { useState, useEffect } from 'react';
import {
  Home,
  LayoutGrid,
  Image as ImageIcon,
  Heart,
  MessageSquare,
  Phone,
  MessageCircle,
  Menu,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/auraData';

const NAV_LINKS = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'Collections', href: '#collections', icon: LayoutGrid },
  { label: 'Gallery', href: '#gallery', icon: ImageIcon },
  { label: 'Reviews', href: '#reviews', icon: Heart },
  { label: 'Enquiry', href: '#enquiry', icon: MessageSquare },
  { label: 'Contact', href: '#contact', icon: Phone },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bookNowHref = buildWhatsAppUrl(
    'Vanakkam Aura.Tn76! I would like to enquire about booking your decoration services. Please share your collections and availability.'
  );

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        background: scrolled
          ? 'rgba(28, 14, 9, 0.92)'
          : 'linear-gradient(to bottom, rgba(24, 12, 7, 0.82) 0%, rgba(24, 12, 7, 0.45) 70%, transparent 100%)',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        transition: 'background 0.3s ease, backdrop-filter 0.3s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '76px',
          gap: '1rem',
        }}
      >
        {/* LEFT: Aura.Tn76 Logo + Subtitle */}
        <a
          href="#home"
          onClick={() => setActiveHref('#home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(250, 245, 238, 0.95)',
              padding: '0.25rem 0.4rem',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src="/assets/aura-logo.png"
              alt="Aura.Tn76 Logo"
              style={{
                height: '34px',
                width: 'auto',
                objectFit: 'contain',
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 600,
                fontSize: '1.2rem',
                color: '#FAF5EE',
                letterSpacing: '0.03em',
              }}
            >
              Aura.Tn76
            </span>
            <span
              style={{
                fontSize: '0.58rem',
                color: '#D8B36A',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                fontWeight: 500,
              }}
            >
              WEDDING &amp; EVENT DECOR STUDIO
            </span>
          </div>
        </a>

        {/* CENTER: Horizontal Navigation with Muted Gold Icons */}
        <nav
          aria-label="Primary navigation"
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(1rem, 1.8vw, 1.75rem)',
          }}
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`header-nav-link ${isActive ? 'is-active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#E8C27A' : '#FAF5EE',
                  padding: '0.35rem 0',
                  position: 'relative',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s ease',
                }}
              >
                <Icon size={15} color="#C49A45" strokeWidth={1.75} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* RIGHT: Outlined Pill "Book Now" Button */}
        <div className="desktop-book-btn" style={{ flexShrink: 0 }}>
          <a
            href={bookNowHref}
            target="_blank"
            rel="noopener noreferrer"
            className="book-now-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.5rem 1.15rem',
              borderRadius: '999px',
              border: '1px solid rgba(196, 154, 69, 0.75)',
              backgroundColor: 'rgba(28, 14, 9, 0.45)',
              color: '#FAF5EE',
              fontSize: '0.85rem',
              fontWeight: 500,
              transition: 'all 0.25s ease',
            }}
          >
            <MessageCircle size={15} color="#E8C27A" />
            <span>Book Now</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="mobile-controls" style={{ display: 'none', alignItems: 'center', gap: '0.55rem' }}>
          <a
            href={bookNowHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book Now on WhatsApp"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid rgba(196, 154, 69, 0.75)',
              backgroundColor: 'rgba(28, 14, 9, 0.55)',
              color: '#E8C27A',
            }}
          >
            <MessageCircle size={17} />
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{
              background: 'rgba(28, 14, 9, 0.55)',
              border: '1px solid rgba(196, 154, 69, 0.55)',
              borderRadius: '6px',
              padding: '0.42rem',
              color: '#FAF5EE',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Fine Decorative Gold Divider Line with Subtle Center Ornament */}
      <div
        aria-hidden="true"
        className="container"
        style={{
          position: 'relative',
          height: '1px',
          background:
            'linear-gradient(to right, transparent 0%, rgba(196, 154, 69, 0.45) 18%, rgba(232, 194, 122, 0.75) 50%, rgba(196, 154, 69, 0.45) 82%, transparent 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'rgba(28, 14, 9, 0.85)',
            padding: '0 0.5rem',
            color: '#E8C27A',
            fontSize: '0.7rem',
            lineHeight: 1,
          }}
        >
          ✦
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: 'rgba(28, 14, 9, 0.96)',
            borderBottom: '1px solid rgba(196, 154, 69, 0.35)',
            padding: '1rem 1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  setMobileOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  fontSize: '0.98rem',
                  fontWeight: 500,
                  color: '#FAF5EE',
                  padding: '0.45rem 0',
                  borderBottom: '1px solid rgba(196, 154, 69, 0.16)',
                }}
              >
                <Icon size={16} color="#C49A45" />
                <span>{link.label}</span>
              </a>
            );
          })}
          <a
            href={bookNowHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: '0.4rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.65rem 1.2rem',
              borderRadius: '999px',
              border: '1px solid rgba(196, 154, 69, 0.8)',
              backgroundColor: 'rgba(94, 33, 41, 0.6)',
              color: '#FAF5EE',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            <MessageCircle size={16} color="#E8C27A" />
            <span>Book Now</span>
          </a>
        </div>
      )}

      <style>{`
        .header-nav-link:hover {
          color: #E8C27A !important;
        }
        .header-nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 1.5px;
          background-color: #E8C27A;
          transition: width 0.25s ease;
        }
        .header-nav-link:hover::after,
        .header-nav-link.is-active::after {
          width: 100%;
        }
        .book-now-pill:hover {
          background-color: rgba(196, 154, 69, 0.14) !important;
          border-color: #E8C27A !important;
        }
        @media (max-width: 960px) {
          .desktop-nav,
          .desktop-book-btn {
            display: none !important;
          }
          .mobile-controls {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
