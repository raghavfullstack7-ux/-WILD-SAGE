import React from 'react';

export default function About() {
  const features = [
    { icon: '🍹', title: 'Full Cocktail Bar', desc: 'An open kitchen bar crafting signature blended mocktails and high-end cocktails.' },
    { icon: '🌿', title: 'Wild Jungle-Themed Décor', desc: 'Custom greenery, rustic woods, and ambient lighting across both indoor and outdoor spaces.' },
    { icon: '🎵', title: 'Live Music & DJ Nights', desc: 'Lively acoustic sessions and weekend DJ events that elevate the local nightlife.' },
    { icon: '🌆', title: 'Rooftop Seating', desc: 'Open-air tables perched atop Sector 118, offering panoramic city views.' },
    { icon: '🎉', title: 'Private Bookings', desc: 'A premium venue choice for birthdays, corporate events, and personal celebrations.' },
    { icon: '📸', title: 'Aesthetic Photography Spots', desc: 'Specially designed corners filled with lush backdrops for your social feeds.' }
  ];

  return (
    <div className="page-wrapper" style={{ backgroundColor: 'var(--color-1)' }}>
      {/* About Header */}
      <section className="block-content-intro" style={{ paddingTop: '8em', backgroundColor: 'transparent' }}>
        <div className="block-content-intro__left">
          <span className="eyebrow" style={{ color: 'var(--color-4)' }}>OUR STORY</span>
        </div>
        <div className="block-content-intro__right">
          <h1 className="title-l">About Wild Sage</h1>
          <div className="block-content-intro__right-description paragraph-l" style={{ maxWidth: '40em' }}>
            <p>
              Wild Sage is a cocktail bar & kitchen perched atop Sector 118, Mohali — curated for good times. Set against a lush wild-jungle theme with both indoor and open-air seating, we bring together bold flavours, handcrafted cocktails, and a vibe that keeps you coming back.
            </p>
            <p style={{ marginTop: '1.5em' }}>
              Whether it's a quiet dinner, a night out with friends, or a private celebration — Wild Sage is where every occasion feels special.
            </p>
          </div>
        </div>
      </section>

      {/* Decorative Image Banner */}
      <section className="block-full-image" style={{ height: '70vh' }}>
        <figure className="block-full-image__figure">
          <img
            src="/assets/BALLENA-FINALS5-1_e82m.jpg"
            alt="Wild Sage Ambiance Banner"
            className="block-full-image__image"
          />
        </figure>
      </section>

      {/* Features Grid */}
      <section className="block-content-intro" style={{ backgroundColor: '#F9FBF3' }}>
        <div className="block-content-intro__left">
          <span className="eyebrow" style={{ color: 'var(--color-3)' }}>THE EXPERIENCE</span>
          <h2 className="title-s" style={{ marginTop: '0.5em' }}>Features</h2>
        </div>

        <div className="block-content-intro__right" style={{ gridColumn: 'span 8' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(2, 1fr)', 
            gap: '3em 2em',
            width: '100%'
          }}>
            {features.map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.8em' }}>
                <span style={{ fontSize: '2em' }}>{feat.icon}</span>
                <h3 className="title-xs" style={{ color: 'var(--color-2)' }}>{feat.title}</h3>
                <p className="paragraph-m" style={{ opacity: 0.8 }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
