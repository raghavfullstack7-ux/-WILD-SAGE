import React from 'react';

export default function Reviews() {
  const reviewsList = [
    { text: "Warm, elegant, and beautifully designed. The lighting, décor, and overall vibe make it a perfect place for both relaxed evenings and special gatherings.", author: "Justdial Reviewer" },
    { text: "Wild jungle-type theme with indoor and outdoor facility, open bar kitchen and music. The ambience is very neat and lively for nature lovers.", author: "Google Local Guide" },
    { text: "One of the bestest places to visit — food and vibe is excellent. Staff is so good, so polite. Food is 11/10.", author: "Swiggy Dineout User" },
    { text: "This restaurant has delicious food, great service, and a beautiful atmosphere. I would definitely visit again.", author: "Restaurant Guru Contributor" },
    { text: "The staff behaviour is also good. Try their Peri Peri Fries, Mango Tango, Paneer Pizza — you will love all these.", author: "Justdial User" }
  ];

  return (
    <div className="page-wrapper reviews-page">
      <div className="menu-header">
        <span className="eyebrow" style={{ color: 'var(--color-4)' }}>TESTIMONIALS</span>
        <h1 className="title-l">Guest Reviews</h1>
        <p className="paragraph-l" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
          Here is what our guests have to say about the culinary delights, ambient atmosphere, and hospitality at Wild Sage.
        </p>
      </div>

      {/* Ratings Dashboard */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '3em',
        maxWidth: '800px',
        margin: '3em auto 0',
        padding: '2em',
        backgroundColor: '#FFFFFF',
        borderRadius: '0.5em',
        boxShadow: '0 5px 25px rgba(0,0,0,0.01)',
        border: '1px solid rgba(0, 0, 0, 0.03)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h3 className="title-sm" style={{ color: 'var(--color-4)' }}>4.1 / 5</h3>
          <span className="eyebrow" style={{ fontSize: '0.7em', color: 'rgba(3,9,13,0.6)' }}>Justdial (131 Reviews)</span>
        </div>
        <div style={{ textAlign: 'center', borderLeft: '1px solid rgba(0,0,0,0.1)', paddingLeft: '3em' }} className="rating-divider">
          <h3 className="title-sm" style={{ color: 'var(--color-4)' }}>4.1 / 5</h3>
          <span className="eyebrow" style={{ fontSize: '0.7em', color: 'rgba(3,9,13,0.6)' }}>Restaurant Guru (839 Reviews)</span>
        </div>
        <div style={{ textAlign: 'center', borderLeft: '1px solid rgba(0,0,0,0.1)', paddingLeft: '3em' }} className="rating-divider">
          <h3 className="title-sm" style={{ color: 'var(--color-4)' }}>4.0 / 5</h3>
          <span className="eyebrow" style={{ fontSize: '0.7em', color: 'rgba(3,9,13,0.6)' }}>Google (363 Reviews)</span>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="reviews-grid">
        {reviewsList.map((rev, idx) => (
          <div key={idx} className="review-card">
            <p className="review-card__text">“{rev.text}”</p>
            <span className="review-card__author">— {rev.author}</span>
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media screen and (max-width: 767px) {
          .rating-divider {
            border-left: none !important;
            padding-left: 0 !important;
            width: 100%;
          }
        }
      `}} />
    </div>
  );
}
