import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Lock body scroll on load
    document.body.classList.add('is-loading');

    const timer = setTimeout(() => {
      setVisible(false);
      document.body.classList.remove('is-loading');
    }, 2800);

    return () => {
      clearTimeout(timer);
      document.body.classList.remove('is-loading');
    };
  }, []);

  const slideUpAnimation = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ 
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          }}
          style={{ zIndex: 9999 }}
        >
          <div className="preloader__content">
            <motion.div 
              className="preloader__phrase"
              {...slideUpAnimation}
            >
              <span className="preloader__phrase-inner">A COCKTAIL BAR</span>
            </motion.div>

            <motion.div 
              className="preloader__logo"
              style={{ width: 'auto', display: 'flex', alignItems: 'center' }}
              {...slideUpAnimation}
            >
              <span className="preloader__logo-inner" style={{ padding: '0 0.8em', display: 'flex', alignItems: 'center' }}>
                <img
                  src="/assets/logo-wildsage-black.png"
                  alt="Wild Sage Logo"
                  style={{ height: '1.25em', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
                />
              </span>
            </motion.div>

            <motion.div 
              className="preloader__phrase"
              {...slideUpAnimation}
            >
              <span className="preloader__phrase-inner">CURATED FOR GOOD TIMES</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
