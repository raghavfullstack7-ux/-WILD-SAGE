import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryItems = [
    { src: '/assets/DJI_20251024194532_0039_D-2048x1152_e82m.jpg', category: 'Ambience', title: 'Rooftop Aerial View' },
    { src: '/assets/BALLENA-FINALS5-1_e82m.jpg', category: 'Ambience', title: 'Lush Jungle Entryway' },
    { src: '/assets/O1A8961-768x956_e82m.jpg', category: 'Ambience', title: 'Indoor Cozy Seating' },
    { src: '/assets/menu-3_e82m.jpg', category: 'Food & Drinks', title: 'Wood-fired Pizza' },
    { src: '/assets/menu_e82m.jpg', category: 'Food & Drinks', title: 'Craft Cocktails' },
    { src: '/assets/O1A8814-2048x1152_e82m.jpg', category: 'Food & Drinks', title: 'Mango Tango Mocktail' },
    { src: '/assets/Events-1-768x956_e82m.jpg', category: 'Events', title: 'Live Music DJ Night' },
    { src: '/assets/O1A8961-823x1024_e82m.jpg', category: 'Ambience', title: 'Rustic Lounge Corners' }
  ];

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="page-wrapper" style={{ padding: '8em 2.5em 5em', backgroundColor: 'var(--color-1)', minHeight: '100vh' }}>
      <div className="menu-header">
        <span className="eyebrow" style={{ color: 'var(--color-4)' }}>VISUAL JOURNEY</span>
        <h1 className="title-l">Gallery</h1>
        <p className="paragraph-l" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
          Take a look at the vibrant atmosphere, bold plates, and signature drinks that define the Wild Sage experience.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="menu-categories-nav">
        {['All', 'Ambience', 'Food & Drinks', 'Events'].map(filter => (
          <button
            key={filter}
            type="button"
            className={`menu-nav-item ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '2em',
        maxWidth: '1200px',
        margin: '3em auto 0'
      }}>
        {filteredItems.map((item, idx) => (
          <motion.div
            key={idx}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ 
              position: 'relative', 
              aspectRatio: '1', 
              borderRadius: '0.5em', 
              overflow: 'hidden',
              cursor: 'zoom-in',
              boxShadow: '0 5px 15px rgba(0,0,0,0.02)'
            }}
            onClick={() => setSelectedImage(item)}
          >
            <img 
              src={item.src} 
              alt={item.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              className="gallery-thumbnail"
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(0deg, rgba(3,9,13,0.7) 0%, rgba(3,9,13,0) 50%)',
              opacity: 0,
              transition: 'opacity 0.3s ease',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '1.5em',
              color: '#fff'
            }} className="gallery-overlay">
              <div>
                <span className="eyebrow" style={{ fontSize: '0.7em', color: 'var(--color-1)' }}>{item.category}</span>
                <h4 style={{ margin: '0.2em 0 0 0', textTransform: 'uppercase', fontSize: '1.1em', fontWeight: 500 }}>{item.title}</h4>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(3,9,13,0.95)',
              zIndex: 10000,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '2em',
              cursor: 'zoom-out'
            }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{ maxWidth: '90%', maxHeight: '85%', position: 'relative' }}
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                style={{ maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: '0.3em' }}
              />
              <div style={{ color: '#fff', marginTop: '1em', textAlign: 'center' }}>
                <span className="eyebrow" style={{ color: 'var(--color-4)', fontSize: '0.8em' }}>{selectedImage.category}</span>
                <h3 className="title-xs" style={{ marginTop: '0.2em' }}>{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simple Hover Styles Injection */}
      <style dangerouslySetInnerHTML={{__html: `
        .gallery-thumbnail:hover {
          transform: scale(1.05);
        }
        div[style*="zoom-in"]:hover .gallery-overlay {
          opacity: 1 !important;
        }
      `}} />
    </div>
  );
}
