import React from 'react';
import { Link } from 'react-router-dom';

export default function Events() {
  return (
    <div className="page-wrapper" style={{ backgroundColor: 'var(--color-1)' }}>
      {/* Page Header */}
      <section className="block-content-intro" style={{ paddingTop: '8em', backgroundColor: 'transparent' }}>
        <div className="block-content-intro__left">
          <span className="eyebrow" style={{ color: 'var(--color-4)' }}>CELEBRATE WITH US</span>
        </div>
        <div className="block-content-intro__right">
          <h1 className="title-l">Events & Private Parties</h1>
          <div className="block-content-intro__right-description paragraph-l" style={{ maxWidth: '40em' }}>
            <p>
              Elevate your next gathering at Wild Sage. From birthday bashes to cocktail mixers and corporate events, our lush rooftop offers the perfect backdrop for memorable celebrations.
            </p>
          </div>
        </div>
      </section>

      {/* Split Content (DJ nights vs Private events) */}
      <section className="block-split-content theme-accent">
        <div className="block-split-content__left">
          <div className="split-gallery">
            <div className="split-gallery__track">
              <div className="split-gallery__slide is-active">
                <img
                  src="/assets/Events-1-768x956_e82m.jpg"
                  alt="DJ Nights at Wild Sage"
                  className="split-gallery__image"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="block-split-content__right" style={{ '--split-bg': 'var(--color-4)' }}>
          <div className="split-content-panel is-active">
            <div className="block-split-content__top">
              <div className="block-split-content__top-content">
                <span className="block-split-content__eyebrow eyebrow">WEEKEND VIBE</span>
                <h2 className="block-split-content__title title-m">Live Music & DJ Nights</h2>
              </div>
            </div>

            <div className="block-split-content__bottom">
              <div className="block-split-content__bottom-content">
                <div className="block-split-content__bottom-col">
                  <div className="block-split-content__content paragraph-l">
                    <p>
                      Every weekend, Wild Sage transforms into a lively social lounge. Catch local acoustic artists or groove to top DJ mixes, all while sipping handcrafted cocktails under the stars.
                    </p>
                  </div>
                  <Link to="/book" className="block-split-content__button link btn-secondary button-light">
                    <span>Reserve a Table</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="10" cy="10" r="10" fill="#F8F2E5" />
                      <path d="M5.96061 9.12923L7.51963 9.1595L12.3934 9.17464L12.8551 9.19734L12.8627 9.1595L12.2345 8.68271L9.87329 6.32149L10.4333 5.76145L14.1038 9.43195L14.1038 9.67413L10.4258 13.3522L9.87329 12.7997L12.2497 10.4234L12.8627 9.96171L12.8551 9.90874L12.3783 9.93144L7.70126 9.94658L5.96818 9.96928L5.96061 9.12923Z" fill="#03090D" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Block (Private parties booking info) */}
      <section className="block-content-intro" style={{ backgroundColor: '#F9FBF3' }}>
        <div className="block-content-intro__left">
          <span className="eyebrow" style={{ color: 'var(--color-2)' }}>VENUE BOOKINGS</span>
          <h2 className="title-s" style={{ marginTop: '0.5em' }}>Private Parties</h2>
        </div>

        <div className="block-content-intro__right">
          <div className="paragraph-l" style={{ display: 'flex', flexDirection: 'column', gap: '1.5em' }}>
            <p>
              Looking to host a private celebration? Our rooftop can be customized to suit your requirements:
            </p>
            <ul style={{ paddingLeft: '1.5em', display: 'flex', flexDirection: 'column', gap: '0.5em' }}>
              <li><strong>Custom Menus:</strong> Curated choice of continental starters, main courses, and beverages.</li>
              <li><strong>Decor Setup:</strong> Coordinated ambient lightning and floral integration.</li>
              <li><strong>Capacity:</strong> Accommodating intimate dinners or large parties up to 150 guests.</li>
            </ul>
            <p style={{ marginTop: '1em' }}>
              To discuss bookings, custom menu design, or check availability, please call us directly at <strong>+91 81120 00092</strong> or email <strong>hello@wildsage.in</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
