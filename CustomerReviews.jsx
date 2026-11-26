import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, X } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/auraData';

const STORAGE_KEY = 'aura_customer_reviews';

export default function CustomerReviews() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...SAMPLE_REVIEWS];
        }
      }
    } catch {
      // ignore storage errors
    }
    return SAMPLE_REVIEWS;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');

  useEffect(() => {
    try {
      const userReviews = reviews.filter((r) => !r.isSample);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userReviews));
    } catch {
      // ignore storage errors
    }
  }, [reviews]);

  const prevReview = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      author: name.trim(),
      occasion: occasion.trim() || 'Celebration',
      rating,
      text: message.trim(),
      isSample: false,
    };

    setReviews((prev) => [newReview, ...prev]);
    setActiveIndex(0);
    setShowForm(false);
    setName('');
    setOccasion('');
    setRating(5);
    setMessage('');
  };

  const current = reviews[activeIndex] || reviews[0];

  return (
    <section
      id="reviews"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-maroon)',
        color: 'var(--text-cream)',
      }}
    >
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <span className="section-eyebrow" style={{ color: 'var(--amber-soft)' }}>
            Testimonials
          </span>
          <h2 className="section-title-tamil" style={{ color: '#FAF5EE' }}>
            மனம் நிறைந்த வார்த்தைகள்
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-cream-soft)' }}>
            Customer Experiences
          </p>
        </div>

        {/* Review Carousel Card */}
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            backgroundColor: 'rgba(42, 24, 16, 0.45)',
            border: '1px solid rgba(232, 168, 73, 0.28)',
            borderRadius: '12px',
            padding: '2.25rem 2rem',
            textAlign: 'center',
          }}
        >
          {/* Stars */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.3rem',
              marginBottom: '1.15rem',
            }}
            aria-label={`${current.rating} out of 5 stars`}
          >
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star
                key={idx}
                size={18}
                fill="#E8A849"
                color="#E8A849"
              />
            ))}
          </div>

          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.15rem, 2.2vw, 1.4rem)',
              fontStyle: 'italic',
              lineHeight: 1.6,
              color: '#FAF5EE',
              margin: '0 0 1.25rem',
            }}
          >
            “{current.text}”
          </p>

          <div style={{ fontSize: '0.9rem', color: 'var(--amber-soft)', fontWeight: 600 }}>
            {current.author} · {current.occasion}
          </div>

          {/* Carousel Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1rem',
              marginTop: '1.5rem',
            }}
          >
            <button
              type="button"
              aria-label="Previous review"
              onClick={prevReview}
              style={{
                background: 'rgba(250, 245, 238, 0.1)',
                border: '1px solid rgba(250, 245, 238, 0.25)',
                color: '#FAF5EE',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-cream-soft)' }}>
              {activeIndex + 1} / {reviews.length}
            </span>
            <button
              type="button"
              aria-label="Next review"
              onClick={nextReview}
              style={{
                background: 'rgba(250, 245, 238, 0.1)',
                border: '1px solid rgba(250, 245, 238, 0.25)',
                color: '#FAF5EE',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Share Your Experience CTA */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="btn-secondary"
          >
            Share Your Experience
          </button>
        </div>
      </div>

      {/* Review Submission Modal */}
      {showForm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share your experience"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'rgba(22, 11, 7, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
          onClick={() => setShowForm(false)}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-cream)',
              color: 'var(--text-dark)',
              borderRadius: '12px',
              maxWidth: '480px',
              width: '100%',
              padding: '1.75rem',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close review form"
              onClick={() => setShowForm(false)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-dark)',
              }}
            >
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>
              Share Your Experience
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '1.25rem' }}>
              Your review will be displayed immediately in the Customer Experiences section.
            </p>

            <form onSubmit={handleSubmitReview} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Occasion (Optional)
                </label>
                <input
                  type="text"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  placeholder="e.g., Wedding, Engagement, Housewarming"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Rating
                </label>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-label={`${num} stars`}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '0.2rem',
                      }}
                    >
                      <Star
                        size={24}
                        fill={num <= rating ? '#E8A849' : 'none'}
                        color={num <= rating ? '#E8A849' : '#B8A99A'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Your Review *
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how Aura helped make your celebration special..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '0.4rem' }}>
                <span>Post Review</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.65rem 0.85rem',
  borderRadius: '6px',
  border: '1px solid var(--border-warm)',
  backgroundColor: '#FFFFFF',
  fontFamily: 'inherit',
  fontSize: '0.92rem',
  color: 'var(--text-dark)',
};
