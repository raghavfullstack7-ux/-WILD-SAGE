import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && name) {
      setSubscribed(true);
      setEmail('');
      setName('');
    }
  };

  const navLinks = [
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Events', path: '/events' },
    { name: 'About Us', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <footer id="footer" className="block-footer">
      <div className="footer">
        <div className="block-footer__content">
          <figure className="block-footer__figure">
            <img
              src="/assets/BALLENA-FINALS50_e82m.png"
              alt="Wild Sage Decorative Logo"
              className="block-footer__image"
            />
          </figure>

          <div className="block-footer__content-description">
            <div className="block-footer__description paragraph-l">
              <p>
                Perched atop Sector 118, Mohali, Wild Sage is a wild jungle-themed cocktail bar & kitchen. We bring together bold flavours, handcrafted cocktails, and a vibe curated for good times.
              </p>
            </div>

            <a
              href="https://instagram.com/wildsage.in"
              className="block-footer__button special-rotate link btn-secondary button-dark"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>FOLLOW US @WILDSAGE.IN</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="10" cy="10" r="10" fill="#F8F2E5" />
                <path
                  d="M5.96159 9.12923L7.52061 9.1595L12.3944 9.17464L12.8561 9.19734L12.8636 9.1595L12.2355 8.68271L9.87427 6.32149L10.4343 5.76145L14.1048 9.43195L14.1048 9.67413L10.4267 13.3522L9.87427 12.7997L12.2506 10.4234L12.8636 9.96171L12.8561 9.90874L12.3793 9.93144L7.70224 9.94658L5.96916 9.96928L5.96159 9.12923Z"
                  fill="#03090D"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="block-footer__menu-form">
          <div className="block-footer__menu">
            <div className="block-footer__eyebrow eyebrow">Navigation</div>

            <nav className="block-footer__menu-content">
              <ul>
                {navLinks.slice(0, 3).map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul>
                {navLinks.slice(3).map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="block-footer__form">
            <div className="block-footer__eyebrow eyebrow">NEWSLETTER</div>

            {subscribed ? (
              <div className="paragraph-l" style={{ color: 'var(--color-4)' }}>
                Thank you for subscribing! Keep an eye on your inbox for upcoming events.
              </div>
            ) : (
              <form className="form-footer" onSubmit={handleSubscribe}>
                <div className="field">
                  <input
                    type="text"
                    id="footer-name-input"
                    placeholder="first and last name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <label htmlFor="footer-name-input">first and last name</label>
                </div>

                <div className="field">
                  <input
                    type="email"
                    id="footer-email-input"
                    placeholder="email*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label htmlFor="footer-email-input">email*</label>
                </div>

                <div className="form__button">
                  <button type="submit" className="link btn-secondary button-dark">
                    <span>SUBSCRIBE</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="10" cy="10" r="10" />
                      <path d="M5.96159 9.12923L7.52061 9.1595L12.3944 9.17464L12.8561 9.19734L12.8636 9.1595L12.2355 8.68271L9.87427 6.32149L10.4343 5.76145L14.1048 9.43195L14.1048 9.67413L10.4267 13.3522L9.87427 12.7997L12.2506 10.4234L12.8636 9.96171L12.8561 9.90874L12.3793 9.93144L7.70224 9.94658L5.96916 9.96928L5.96159 9.12923Z" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="copyright">
        <div className="block-footer__logotype">
          <div className="footer-logo-text-flex">
            <div className="footer-logo-word">
              {"WILD".split("").map((char, index) => (
                <span key={index}>{char}</span>
              ))}
            </div>
            <div className="footer-logo-space">&nbsp;</div>
            <div className="footer-logo-word">
              {"SAGE".split("").map((char, index) => (
                <span key={index}>{char}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="copyright-content">
          <div>
            <div className="link-mini">WILD SAGE © 2026. ALL RIGHTS RESERVED.</div>
          </div>
          <div className="terms">
            <Link to="/contact" className="link-mini">
              Find Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
