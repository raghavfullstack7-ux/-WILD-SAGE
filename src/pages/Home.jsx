import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  // Split Content State
  const [splitIndex, setSplitIndex] = useState(0);
  const splitPanels = [
    {
      eyebrow: 'THE KITCHEN',
      title: 'Flavors that hold the moment',
      desc: 'Our menu covers North Indian, South Indian, Asian, Chinese, Continental, Italian, and Mughlai dishes. Crafted with bold ingredients, every plate is meant to be shared in good company.',
      image: '/assets/menu-3_e82m.jpg',
      btnText: 'Explore Menu',
      btnPath: '/menu',
      theme: 'theme-accent' // Terracotta
    },
    {
      eyebrow: 'THE DECOR',
      title: 'Wild jungle-themed oasis',
      desc: 'Set against a lush wild-jungle theme with both indoor and open-air rooftop seating. Designed with natural greenery and aesthetic photography spots to make every moment picture-perfect.',
      image: '/assets/O1A8961-768x956_e82m.jpg',
      btnText: 'View Gallery',
      btnPath: '/gallery',
      theme: 'theme-green' // Sage Green
    },
    {
      eyebrow: 'THE LOUNGE',
      title: 'Perched atop the city',
      desc: 'A vibrant open kitchen bar serving handcrafted drinks and signature mocktails like our crowd favourite Mango Tango. Accompanied by live music and DJ nights that keep you coming back.',
      image: '/assets/menu_e82m.jpg',
      btnText: 'Events & Vibe',
      btnPath: '/events',
      theme: 'theme-blue' // Dusty Blue
    }
  ];

  const handleNextSplit = () => {
    setSplitIndex((prev) => (prev + 1) % splitPanels.length);
  };

  const handlePrevSplit = () => {
    setSplitIndex((prev) => (prev - 1 + splitPanels.length) % splitPanels.length);
  };

  // Slider State
  const [sliderIndex, setSliderIndex] = useState(0);
  const sliderCards = [
    {
      title: 'EVENTS',
      desc: 'Live music, DJ nights, and private bookings.',
      image: '/assets/Events-1-768x956_e82m.jpg',
      link: '/events'
    },
    {
      title: 'GALLERY',
      desc: 'Aesthetic spots, lush decor, and happy moments.',
      image: '/assets/O1A8961-768x956_e82m.jpg',
      link: '/gallery'
    },
    {
      title: 'MENU',
      desc: 'Bold flavours, drinks, and crowd favourites.',
      image: '/assets/menu-3_e82m.jpg',
      link: '/menu'
    }
  ];

  const handleNextSlide = () => {
    if (sliderIndex < sliderCards.length - 1) {
      setSliderIndex((prev) => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    if (sliderIndex > 0) {
      setSliderIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="page-wrapper">
      {/* 1. Hero Block */}
      <section className="block-hero">
        <div className="block-hero__bg">
          <video
            className="block-hero__bg-media"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src="/assets/herohome2_e82m.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="block-hero__content">
          <motion.h1 
            className="block-hero__title title-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            A Cocktail Bar & Kitchen — Perched atop the city, Curated for good times.
          </motion.h1>
        </div>
      </section>

      {/* 2. Text + Image Block */}
      <section className="block-text-image">
        <figure className="block-card-content__figure">
          <img
            src="/assets/DJI_20251024194532_0039_D-2048x1152_e82m.jpg"
            alt="Wild Sage Aerial View"
            className="block-card-content__image"
          />
        </figure>

        <div className="block-text-image__top">
          <div className="block-text-image__top-content">
            <span className="block-text-image__eyebrow eyebrow">ROOFTOP & BAR</span>
            <h2 className="block-text-image__title title-xl">
              Wild Sage, where gathering feels natural
            </h2>
          </div>
        </div>

        <div className="block-text-image__bottom">
          <div className="block-text-image__bottom-content">
            <div className="block-text-image__content paragraph-l">
              <p>
                Guided by bold flavours, handcrafted drinks, and natural jungle aesthetics. An open-air dining experience perched atop Mohali, curated to deliver memorable celebrations.
              </p>
            </div>

            <Link to="/about" className="block-text-image__button link btn-secondary button-light">
              <span>EXPLORE OUR STORY</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="10" />
                <path d="M5.96159 9.12923L7.52061 9.1595L12.3944 9.17464L12.8561 9.19734L12.8636 9.1595L12.2355 8.68271L9.87427 6.32149L10.4343 5.76145L14.1048 9.43195L14.1048 9.67413L10.4267 13.3522L9.87427 12.7997L12.2506 10.4234L12.8636 9.96171L12.8561 9.90874L12.3793 9.93144L7.70224 9.94658L5.96916 9.96928L5.96159 9.12923Z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Split Content Block */}
      <section className={`block-split-content ${splitPanels[splitIndex].theme}`}>
        <div className="block-split-content__left">
          <div className="split-gallery">
            <div className="split-gallery__track">
              {splitPanels.map((panel, idx) => (
                <div 
                  key={idx} 
                  className={`split-gallery__slide ${idx === splitIndex ? 'is-active' : ''}`}
                >
                  <img
                    src={panel.image}
                    alt={panel.title}
                    className="split-gallery__image"
                  />
                </div>
              ))}
            </div>

            <div className="split-gallery__dots">
              {splitPanels.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`split-gallery__dot ${idx === splitIndex ? 'is-active' : ''}`}
                  onClick={() => setSplitIndex(idx)}
                />
              ))}
            </div>

            <div className="split-gallery__arrows">
              <button 
                type="button" 
                className="split-gallery__arrow split-gallery__arrow--prev"
                onClick={handlePrevSplit}
              >
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 7H1M1 7L7 1M1 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button 
                type="button" 
                className="split-gallery__arrow split-gallery__arrow--next"
                onClick={handleNextSplit}
              >
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 7H19M19 7L13 1M19 7L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="block-split-content__right">
          {splitPanels.map((panel, idx) => (
            <div 
              key={idx} 
              className={`split-content-panel ${idx === splitIndex ? 'is-active' : ''}`}
            >
              <div className="block-split-content__top">
                <div className="block-split-content__top-content">
                  <span className="block-split-content__eyebrow eyebrow">{panel.eyebrow}</span>
                  <h2 className="block-split-content__title title-m">{panel.title}</h2>
                </div>
              </div>

              <div className="block-split-content__bottom">
                <div className="block-split-content__bottom-content">
                  <div className="block-split-content__bottom-col">
                    <div className="block-split-content__content paragraph-l">
                      <p>{panel.desc}</p>
                    </div>

                    <Link to={panel.btnPath} className="block-split-content__button link btn-secondary button-light">
                      <span>{panel.btnText}</span>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="10" cy="10" r="10" fill="#F8F2E5" />
                        <path d="M5.96061 9.12923L7.51963 9.1595L12.3934 9.17464L12.8551 9.19734L12.8627 9.1595L12.2345 8.68271L9.87329 6.32149L10.4333 5.76145L14.1038 9.43195L14.1038 9.67413L10.4258 13.3522L9.87329 12.7997L12.2497 10.4234L12.8627 9.96171L12.8551 9.90874L12.3783 9.93144L7.70126 9.94658L5.96818 9.96928L5.96061 9.12923Z" fill="#03090D" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Full Image Block */}
      <section className="block-full-image">
        <figure className="block-full-image__figure">
          <img
            src="/assets/O1A8814-2048x1152_e82m.jpg"
            alt="Wild Sage Panoramic"
            className="block-full-image__image"
          />
        </figure>
      </section>

      {/* 5. Content Intro Block */}
      <section className="block-content-intro">
        <div className="block-content-intro__left">
          <span className="block-content-intro__eyebrow eyebrow">JUNGLE ESCAPE</span>
        </div>

        <div className="block-content-intro__right">
          <h2 className="block-content-intro__right-title title-m">
            An open kitchen and cocktail bar perched atop Mohali, surrounded by lush flora.
          </h2>

          <div className="block-content-intro__right-description paragraph-l">
            <p>
              Around our tables, the jungle comes alive. Enjoy handcrafted blends, DJ beats, and unforgettable moments perched atop the city.
            </p>
          </div>

          <Link to="/gallery" className="block-content-intro__button link btn-secondary button-dark">
            <span>EXPLORE GALLERY</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="10" />
              <path d="M5.96159 9.12923L7.52061 9.1595L12.3944 9.17464L12.8561 9.19734L12.8636 9.1595L12.2355 8.68271L9.87427 6.32149L10.4343 5.76145L14.1048 9.43195L14.1048 9.67413L10.4267 13.3522L9.87427 12.7997L12.2506 10.4234L12.8636 9.96171L12.8561 9.90874L12.3793 9.93144L7.70224 9.94658L5.96916 9.96928L5.96159 9.12923Z" />
            </svg>
          </Link>
        </div>
      </section>

      {/* 6. Slider Block */}
      <section className="block-slider block-slider--full">
        <div className="block-slider-title">
          <span className="eyebrow">WHAT WE OFFER</span>
          <h2 className="title-s">Good vibes only</h2>
        </div>

        <div className="block-slider__container">
          <div className="block-slider__swiper">
            <div 
              className="block-slider__slides-wrapper"
              style={{ transform: `translateX(-${sliderIndex * (100 / sliderCards.length)}%)` }}
            >
              {sliderCards.map((card, idx) => (
                <div key={idx} className="block-slider__slide">
                  <div className="block-slider__card">
                    <figure className="block-slider__figure">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="block-slider__image"
                      />
                    </figure>

                    <div className="block-slider__content">
                      <h3 className="block-slider__title title-xs">{card.title}</h3>
                      <div className="block-slider__bottom">
                        <p className="block-slider__description paragraph-l">{card.desc}</p>
                        <Link to={card.link} className="block-slider__link link btn-secondary button-light">
                          <span>EXPLORE</span>
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="10" cy="10" r="10" fill="currentColor" />
                            <path d="M5.96159 9.12923L7.52061 9.1595L12.3944 9.17464L12.8561 9.19734L12.8636 9.1595L12.2355 8.68271L9.87427 6.32149L10.4343 5.76145L14.1048 9.43195L14.1048 9.67413L10.4267 13.3522L9.87427 12.7997L12.2506 10.4234L12.8636 9.96171L12.8561 9.90874L12.3793 9.93144L7.70224 9.94658L5.96916 9.96928L5.96159 9.12923Z" fill="var(--color-2, #03090D)" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="block-slider__navigation">
              <button
                type="button"
                className="block-slider__nav-btn"
                disabled={sliderIndex === 0}
                onClick={handlePrevSlide}
                aria-label="Previous slide"
              >
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 7H1M1 7L7 1M1 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="block-slider__progress">
                <div 
                  className="block-slider__progress-bar"
                  style={{ 
                    left: `${(sliderIndex / (sliderCards.length - 1)) * 50}%`,
                    width: '50%'
                  }}
                />
              </div>

              <button
                type="button"
                className="block-slider__nav-btn"
                disabled={sliderIndex === sliderCards.length - 1}
                onClick={handleNextSlide}
                aria-label="Next slide"
              >
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 7H19M19 7L13 1M19 7L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Media Intro Block */}
      <section className="block-media-intro">
        <div className="block-media-intro__left">
          <span className="block-media-intro__eyebrow eyebrow">OUR SPIRIT</span>
        </div>

        <div className="block-media-intro__center">
          <img
            src="/assets/BALLENA-FINALS5-1_e82m.jpg"
            alt="Wild Sage Vibe"
            className="block-media-intro__media block-media-intro__image"
          />
        </div>

        <div className="block-media-intro__right">
          <h2 className="block-media-intro__title title-m">
            Hospitality that feels natural
          </h2>

          <div className="block-media-intro__bottom">
            <div className="block-media-intro__description paragraph-l">
              <p>
                At Wild Sage, we craft cocktails and menus designed to keep the conversation flowing. Set against custom greenery and rustic layouts, our hospitality brings together local warmth and global standards.
              </p>
            </div>

            <Link to="/about" className="block-media-intro__button link btn-secondary button-dark">
              <span>About Us</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="10" fill="#F8F2E5" />
                <path d="M5.96159 9.12923L7.52061 9.1595L12.3944 9.17464L12.8561 9.19734L12.8636 9.1595L12.2355 8.68271L9.87427 6.32149L10.4343 5.76145L14.1048 9.43195L14.1048 9.67413L10.4267 13.3522L9.87427 12.7997L12.2506 10.4234L12.8636 9.96171L12.8561 9.90874L12.3793 9.93144L7.70224 9.94658L5.96916 9.96928L5.96159 9.12923Z" fill="#03090D" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Card Content Block */}
      <section className="block-card-content">
        <figure className="block-card-content__figure">
          <img
            src="/assets/O1A8814-2048x1152_e82m.jpg"
            alt="Wild Sage Ground View"
            className="block-card-content__image"
          />
        </figure>

        <div className="block-card-content-box">
          <div className="block-card-content__title-content">
            <span className="block-card-content__eyebrow eyebrow">CONTACT & LOCATION</span>
            <h2 className="block-card-content__title title-sm">
              A meeting point, perched atop the city
            </h2>
          </div>

          <div className="block-card-content__description-content">
            <div className="block-card-content__description eyebrow">
              <p>HOURS 12:00 PM – 1:00 AM DAILY</p>
              <p>
                PHONE +91 81120 00092<br />
                PHONE 2 +91 81120 00091
              </p>
              <p style={{ textTransform: 'none' }}>
                HPCL Petrol Pump, Chandigarh-Kharar Highway, Sector 118, Mohali, Punjab – 140301
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
