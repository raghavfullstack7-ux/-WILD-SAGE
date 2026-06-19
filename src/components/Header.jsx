import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Events', path: '/events' },
    { name: 'About Us', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header className={`block-header ${isOpen ? 'is-menu-open' : ''}`} aria-label="Main header">
        <div className="block-header__container">
          <Link to="/book" className="block-header__book-btn" onClick={closeMenu} aria-label="Book a Table">
            <span className="block-header__book-btn-text">BOOK A TABLE</span>
            <span className="block-header__book-btn-icon"><CalendarDays size={18} /></span>
          </Link>

          <Link to="/" className="block-header__logo" aria-label="Wild Sage Logo" onClick={closeMenu}>
            <img
              src="/assets/logo-wildsage.png"
              alt="Wild Sage Logo"
            />
          </Link>

          <button
            type="button"
            className="block-header__toggle"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            onClick={toggleMenu}
          >
            <span className="block-header__toggle-line"></span>
            <span className="block-header__toggle-line"></span>
            <span className="block-header__toggle-line"></span>
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              className="block-header__menu is-open"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Main navigation"
            >
              <div className="block-header__menu-container">
                <div className="block-header__menu-inner">
                  {/* Close button for safety */}
                  <button
                    type="button"
                    className="block-header__close"
                    aria-label="Close Menu"
                    onClick={closeMenu}
                    style={{ display: 'block' }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>

                  <div style={{ display: 'flex', flexDirection: 'row', gap: '3em', width: '100%', justifyContent: 'space-between', alignItems: 'stretch' }}>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2em', justifyContent: 'center', paddingLeft: '2em' }}>
                      <ul className="block-header__nav">
                        {navLinks.map((link, idx) => (
                          <motion.li
                            key={link.name}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 * idx, duration: 0.5 }}
                          >
                            <Link
                              to={link.path}
                              className={location.pathname === link.path ? 'active' : ''}
                              onClick={closeMenu}
                            >
                              {link.name}
                            </Link>
                          </motion.li>
                        ))}
                      </ul>

                      <motion.div
                        className="block-header__social"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 * navLinks.length, duration: 0.5 }}
                      >
                        <a href="https://instagram.com/wildsage.in" target="_blank" rel="noopener noreferrer">
                          Instagram
                          <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M-0.000109392 5.89196L1.19427 4.74309L4.86839 1.09171L5.23239 0.761836L5.20964 0.727711L4.37927 0.841461H0.830266V-0.000289448H6.34714L6.52914 0.181711V5.70996H5.69877V2.13821L5.81252 1.33059L5.76702 1.29646L5.42577 1.67184L1.92227 5.19809L0.636891 6.51759L-0.000109392 5.89196Z" fill="currentColor" />
                          </svg>
                        </a>
                        <a href="https://shoutlo.com/restaurants/wild-sage-sector-118-mohali" target="_blank" rel="noopener noreferrer">
                          Shoutlo Deals
                          <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M-0.000109392 5.89196L1.19427 4.74309L4.86839 1.09171L5.23239 0.761836L5.20964 0.727711L4.37927 0.841461H0.830266V-0.000289448H6.34714L6.52914 0.181711V5.70996H5.69877V2.13821L5.81252 1.33059L5.76702 1.29646L5.42577 1.67184L1.92227 5.19809L0.636891 6.51759L-0.000109392 5.89196Z" fill="currentColor" />
                          </svg>
                        </a>
                      </motion.div>
                    </div>

                    <div className="header-image" style={{ flex: 1.2, position: 'relative' }}>
                      <img
                        src="/assets/menu-3_e82m.jpg"
                        alt="Wild Sage Ambience"
                        className="block-header__menu-image"
                        style={{ height: '100%', objectFit: 'cover', minHeight: '350px' }}
                      />

                      <div className="header-image__text">
                        <p className="header-image__text-left eyebrow">
                          a cocktail bar
                        </p>

                        <div className="header-image__mini">
                          <img
                            src="/assets/Capa-2_e82m.svg"
                            alt="Motif Icon"
                          />
                        </div>

                        <p className="header-image__text-right eyebrow">curated for good times</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
