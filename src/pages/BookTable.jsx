import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function BookTable() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    date: '',
    time: '19:00',
    seating: 'No Preference'
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.date) {
      setSubmitted(true);
    }
  };

  return (
    <div className="page-wrapper booking-page">
      <div className="booking-card">
        {submitted ? (
          <motion.div 
            className="success-message"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="success-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="title-sm" style={{ color: 'var(--color-4)', marginTop: '0.5em' }}>Reservation Confirmed</h2>
            <p className="paragraph-l" style={{ opacity: 0.8, marginTop: '0.5em' }}>
              Thank you, <strong>{formData.name}</strong>! Your table for <strong>{formData.guests} guests</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong> has been successfully booked.
            </p>
            <p className="paragraph-m" style={{ opacity: 0.6, marginTop: '0.2em' }}>
              An SMS confirmation has been sent to {formData.phone}.
            </p>
            <button 
              type="button" 
              className="booking-submit-btn" 
              style={{ marginTop: '2em', width: 'auto', padding: '1em 2em' }}
              onClick={() => setSubmitted(false)}
            >
              Book Another Table
            </button>
          </motion.div>
        ) : (
          <>
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow" style={{ color: 'var(--color-4)' }}>SECURE YOUR SPOT</span>
              <h1 className="title-sm" style={{ marginTop: '0.5em', marginBottom: '0.5em' }}>Book a Table</h1>
              <p className="paragraph-m" style={{ opacity: 0.8 }}>
                Fill out the details below to reserve your dining experience at Wild Sage. Open daily from 12:00 PM to 1:00 AM.
              </p>
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="booking-field">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5em' }} className="form-row">
                <div className="booking-field">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 99999 99999"
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@example.com"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5em' }} className="form-row">
                <div className="booking-field">
                  <label htmlFor="guests">Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <div className="booking-field">
                  <label htmlFor="date">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="time">Time</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="booking-field">
                <label htmlFor="seating">Seating Preference</label>
                <select
                  id="seating"
                  name="seating"
                  value={formData.seating}
                  onChange={handleChange}
                >
                  <option value="No Preference">No Preference</option>
                  <option value="Indoor (Jungle Theme)">Indoor (Jungle Theme)</option>
                  <option value="Outdoor (Rooftop View)">Outdoor (Rooftop View)</option>
                </select>
              </div>

              <button type="submit" className="booking-submit-btn" style={{ marginTop: '1em' }}>
                Confirm Booking
              </button>
            </form>
          </>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media screen and (max-width: 550px) {
          .form-row {
            grid-template-columns: 1fr !important;
            gap: 1.5em !important;
          }
        }
      `}} />
    </div>
  );
}
