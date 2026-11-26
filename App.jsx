import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CelebrationCategories from './components/CelebrationCategories';
import Collections from './components/Collections';
import Gallery from './components/Gallery';
import AboutAura from './components/AboutAura';
import CustomerReviews from './components/CustomerReviews';
import CustomEnquiry from './components/CustomEnquiry';
import ContactLocation from './components/ContactLocation';
import Footer from './components/Footer';
import { buildWhatsAppUrl } from './data/auraData';

export default function App() {
  const [galleryFilter, setGalleryFilter] = useState('All');

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CelebrationCategories />
        <Collections onSelectCategory={setGalleryFilter} />
        <Gallery activeFilter={galleryFilter} onFilterChange={setGalleryFilter} />
        <AboutAura />
        <CustomerReviews />
        <CustomEnquiry />
        <ContactLocation />
      </main>
      <Footer />

      {/* Mobile Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(
          'Vanakkam Aura.Tn76! I would like to enquire about your wedding and event decoration services.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="mobile-floating-wa"
        style={{
          display: 'none',
          position: 'fixed',
          bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
          right: '1rem',
          zIndex: 150,
          backgroundColor: '#5E2129',
          color: '#FAF5EE',
          border: '1px solid #C49A45',
          borderRadius: '999px',
          padding: '0.7rem 1.1rem',
          alignItems: 'center',
          gap: '0.45rem',
          fontSize: '0.86rem',
          fontWeight: 600,
          boxShadow: '0 6px 18px rgba(42, 24, 16, 0.28)',
        }}
      >
        <MessageCircle size={17} color="#E8C27A" />
        <span>WhatsApp</span>
      </a>

      <style>{`
        @media (max-width: 768px) {
          .mobile-floating-wa {
            display: inline-flex !important;
          }
          footer {
            padding-bottom: 5rem !important;
          }
        }
      `}</style>
    </>
  );
}
