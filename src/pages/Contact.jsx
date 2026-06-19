import React from 'react';

export default function Contact() {
  return (
    <div className="page-wrapper" style={{ padding: '8em 2.5em 5em', backgroundColor: 'var(--color-1)', minHeight: '100vh' }}>
      <div className="menu-header">
        <span className="eyebrow" style={{ color: 'var(--color-4)' }}>FIND US</span>
        <h1 className="title-l">Contact & Location</h1>
        <p className="paragraph-l" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
          Have questions or want to drop by? Check our coordinates, call our team, or check our weekly opening hours.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr',
        gap: '4em',
        maxWidth: '1200px',
        margin: '4em auto 0'
      }} className="contact-grid">
        
        {/* Info panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3em' }}>
          <div>
            <span className="eyebrow" style={{ color: 'rgba(3,9,13,0.5)' }}>RESTAURANT ADDRESS</span>
            <p className="paragraph-l" style={{ marginTop: '0.8em', color: 'var(--color-2)', fontWeight: 500 }}>
              HPCL Petrol Pump, Chandigarh-Kharar Highway, Sector 118, Village Daun, Sahibzada Ajit Singh Nagar, Mohali – 140301, Punjab
            </p>
          </div>

          <div>
            <span className="eyebrow" style={{ color: 'rgba(3,9,13,0.5)' }}>RESERVATIONS & ORDERS</span>
            <p className="paragraph-l" style={{ marginTop: '0.8em', color: 'var(--color-2)', fontWeight: 500 }}>
              +91 81120 00092<br />
              +91 81120 00091
            </p>
          </div>

          <div>
            <span className="eyebrow" style={{ color: 'rgba(3,9,13,0.5)' }}>OPENING HOURS</span>
            <p className="paragraph-l" style={{ marginTop: '0.8em', color: 'var(--color-2)', fontWeight: 500 }}>
              Monday – Sunday: 12:00 PM – 1:00 AM
            </p>
          </div>
        </div>

        {/* Map panel */}
        <div style={{ borderRadius: '0.5em', overflow: 'hidden', boxShadow: '0 5px 25px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.05)', height: '400px' }}>
          <iframe 
            title="Wild Sage Google Map"
            src="https://maps.google.com/maps?q=30.737405,76.683433&z=16&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy"
          />
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media screen and (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 3em !important;
          }
        }
      `}} />
    </div>
  );
}
