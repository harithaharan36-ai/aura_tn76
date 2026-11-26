import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/auraData';

export default function ContactLocation() {
  const whatsappUrl = buildWhatsAppUrl(
    'Vanakkam Aura.Tn76! I would like to enquire about your wedding and event decoration services. Please share your collections, pricing and availability.'
  );

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-cream-alt)' }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Visit &amp; Connect</span>
          <h2 className="section-title-tamil">எங்களை தொடர்பு கொள்ள</h2>
          <p className="section-subtitle">
            Aura.Tn76 · Tenkasi, Tamil Nadu
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {/* Address & Contact Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-warm)',
              borderRadius: '12px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>
              {BUSINESS_INFO.handle} / {BUSINESS_INFO.name} — {BUSINESS_INFO.tamilName}
            </h3>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <MapPin size={20} color="var(--bg-maroon)" style={{ flexShrink: 0, marginTop: '3px' }} />
              <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                {BUSINESS_INFO.address}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} color="var(--bg-maroon)" />
                <a
                  href={`tel:${BUSINESS_INFO.primaryPhone.replace(/\s+/g, '')}`}
                  style={{ fontWeight: 600, color: 'var(--text-dark)' }}
                >
                  {BUSINESS_INFO.primaryPhone}
                </a>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>(Primary)</span>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} color="var(--gold-antique)" />
                <a
                  href={`tel:${BUSINESS_INFO.alternatePhone.replace(/\s+/g, '')}`}
                  style={{ fontWeight: 500, color: 'var(--text-dark)' }}
                >
                  {BUSINESS_INFO.alternatePhone}
                </a>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>(Alternate Booking)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
              <a
                href={`tel:${BUSINESS_INFO.primaryPhone.replace(/\s+/g, '')}`}
                aria-label="Call Aura.Tn76 at +91 77086 89991"
                className="btn-primary"
                style={{ padding: '0.65rem 1.15rem', fontSize: '0.88rem' }}
              >
                <Phone size={15} />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Aura.Tn76 on WhatsApp"
                className="btn-outline-dark"
                style={{ padding: '0.65rem 1.15rem', fontSize: '0.88rem' }}
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Aura.Tn76 on Instagram"
                className="btn-outline-dark"
                style={{ padding: '0.65rem 1.15rem', fontSize: '0.88rem' }}
              >
                <ExternalLink size={15} />
                <span>Instagram</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Google Maps directions to Aura.Tn76"
                className="btn-outline-dark"
                style={{ padding: '0.65rem 1.15rem', fontSize: '0.88rem' }}
              >
                <Navigation size={15} />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Business Hours Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-warm)',
              borderRadius: '12px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Clock size={20} color="var(--bg-maroon)" />
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>
                  Business Hours
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {BUSINESS_INFO.hours.map((row) => (
                  <div
                    key={row.day}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.92rem',
                      paddingBottom: '0.45rem',
                      borderBottom: '1px dashed rgba(196, 154, 69, 0.25)',
                    }}
                  >
                    <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>{row.day}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{row.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-cream)',
                borderLeft: '3px solid var(--gold-antique)',
                padding: '0.85rem 1rem',
                borderRadius: '6px',
                fontSize: '0.85rem',
                color: 'var(--text-dark)',
              }}
            >
              {BUSINESS_INFO.dmHoursNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
