import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/auraData';

export default function CustomEnquiry() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    occasion: '',
    interest: '',
    eventDate: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const lines = [
      'Vanakkam Aura.Tn76! I have a custom celebration enquiry:',
      `Name: ${form.name}`,
      form.phone ? `Phone: ${form.phone}` : null,
      form.occasion ? `Event Type: ${form.occasion}` : null,
      form.eventDate ? `Event Date: ${form.eventDate}` : null,
      form.interest ? `Required Decoration: ${form.interest}` : null,
      form.message ? `Additional Message: ${form.message}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="enquiry"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg-cream)' }}
    >
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <span className="section-eyebrow">Custom Creations</span>
          <h2 className="section-title-tamil">
            உங்கள் விருப்பம்... எங்கள் படைப்பு
          </h2>
          <p
            className="tamil-sans"
            style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              margin: '0.5rem auto 0',
              maxWidth: '580px',
            }}
          >
            உங்களுக்கு பிடித்த நிறம், வடிவம், நிகழ்வு — அனைத்தையும் எங்களுடன் பகிருங்கள்.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: '760px',
            margin: '0 auto',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--border-warm)',
            borderRadius: '12px',
            padding: '2.25rem',
            boxShadow: 'var(--shadow-warm)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.15rem',
            }}
          >
            <div>
              <label style={labelStyle}>Name *</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                style={fieldStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g., +91 98765 43210"
                style={fieldStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Event Type</label>
              <select
                name="occasion"
                value={form.occasion}
                onChange={handleChange}
                style={fieldStyle}
              >
                <option value="">Select occasion</option>
                <option value="Wedding">Wedding</option>
                <option value="Engagement">Engagement</option>
                <option value="Baby Shower">Baby Shower</option>
                <option value="Housewarming">Housewarming</option>
                <option value="Birthday">Birthday</option>
                <option value="Special Celebration">Special Celebration</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Required Decoration</label>
              <select
                name="interest"
                value={form.interest}
                onChange={handleChange}
                style={fieldStyle}
              >
                <option value="">Select category</option>
                <option value="Customized Decoration Plates">Customized Decoration Plates</option>
                <option value="Aarathi Plates">Aarathi Plates</option>
                <option value="Return Gifts">Return Gifts</option>
                <option value="Decorative Gift Arrangements">Decorative Gift Arrangements</option>
                <option value="Doll Rentals">Doll Rentals</option>
                <option value="Event Decoration Creations">Event Decoration Creations</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Event Date</label>
              <input
                type="date"
                name="eventDate"
                value={form.eventDate}
                onChange={handleChange}
                style={fieldStyle}
              />
            </div>
          </div>

          <div style={{ marginTop: '1.15rem' }}>
            <label style={labelStyle}>Additional Message</label>
            <textarea
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your celebration..."
              style={{ ...fieldStyle, resize: 'vertical' }}
            />
          </div>

          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <button type="submit" className="btn-primary" style={{ minWidth: '240px' }}>
              <MessageCircle size={18} />
              <span>Send Enquiry on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.85rem',
  fontWeight: 600,
  color: 'var(--text-dark)',
  marginBottom: '0.35rem',
};

const fieldStyle = {
  width: '100%',
  padding: '0.7rem 0.9rem',
  borderRadius: '6px',
  border: '1px solid var(--border-warm)',
  backgroundColor: 'var(--bg-cream)',
  fontFamily: 'inherit',
  fontSize: '0.92rem',
  color: 'var(--text-dark)',
};
