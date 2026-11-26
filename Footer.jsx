import React from 'react';
import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/auraData';

export default function Footer() {
  const waUrl = buildWhatsAppUrl('Hello Aura.Tn76! I would like to enquire.');

  return (
    <footer
      style={{
        backgroundColor: '#2A1810',
        color: 'var(--text-cream)',
        padding: '3.5rem 0 2rem',
        borderTop: '3px solid var(--gold-antique)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.25rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid rgba(250, 245, 238, 0.14)',
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: 'inline-block',
                backgroundColor: 'rgba(250, 245, 238, 0.96)',
                padding: '0.6rem 0.9rem',
                borderRadius: '10px',
                marginBottom: '0.9rem',
              }}
            >
              <img
                src="/assets/aura-logo.png"
                alt="Aura — ஆரா Logo"
                style={{ height: '52px', width: 'auto' }}
              />
            </div>
            <p
              style={{
                color: 'var(--amber-soft)',
                fontSize: '0.82rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                margin: '0 0 0.5rem',
              }}
            >
              Positive Vibes Only
            </p>
            <p
              className="tamil-serif"
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-cream-soft)',
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              சுபமான தொடக்கம்... அழகான நினைவுகள்... என்றும் மகிழ்ச்சி.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.1rem', color: '#FAF5EE', marginBottom: '0.9rem' }}>
              Explore
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-cream-soft)' }}>
              <li><a href="#home">Home</a></li>
              <li><a href="#collections">Collections</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '1.1rem', color: '#FAF5EE', marginBottom: '0.9rem' }}>
              Tenkasi Studio
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-cream-soft)', margin: '0 0 0.85rem', lineHeight: 1.6 }}>
              {BUSINESS_INFO.address}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.9rem' }}>
              <a
                href={`tel:${BUSINESS_INFO.primaryPhone.replace(/\s+/g, '')}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Phone size={14} color="var(--amber-soft)" />
                <span>{BUSINESS_INFO.primaryPhone}</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.alternatePhone.replace(/\s+/g, '')}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Phone size={14} color="var(--amber-soft)" />
                <span>{BUSINESS_INFO.alternatePhone}</span>
              </a>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aura Instagram"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(250, 245, 238, 0.25)',
                  fontSize: '0.82rem',
                }}
              >
                <ExternalLink size={14} />
                <span>Instagram</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aura WhatsApp"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(250, 245, 238, 0.25)',
                  fontSize: '0.82rem',
                }}
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.8rem',
            color: 'rgba(230, 216, 200, 0.72)',
          }}
        >
          <span>© {new Date().getFullYear()} Aura.Tn76 (ஆரா). All rights reserved.</span>
          <span>Private Concept Demo by HS Nexora</span>
        </div>
      </div>
    </footer>
  );
}
