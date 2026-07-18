import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Mail, Phone, Clock, Send, Loader2, CheckCircle } from 'lucide-react';
import './ContactUs.css';

const API_URL = 'http://localhost:3001';

const ContactUs = () => {
  const containerRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch(`${API_URL}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send message');
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset success banner after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="contact-container" ref={containerRef}>
      <div className="contact-wrapper">

        {/* Left Side: Contact Information */}
        <div className="contact-info-card">
          <h2 className="contact-info-title">Get in Touch</h2>

          <div className="info-item">
            <div className="info-icon-wrapper">
              <MapPin size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">Address</span>
              <p className="info-text">
                SIEMENS Center of Excellence,<br />
                NIT Trichy,<br />
                Tamil Nadu, India – 620015
              </p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon-wrapper">
              <Mail size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">Email</span>
              <p className="info-text">sales@zerowingsaero.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon-wrapper">
              <Phone size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">Phone</span>
              <p className="info-text">+91 9150402987</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon-wrapper">
              <Clock size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">Business Hours</span>
              <p className="info-text">
                Monday – Friday: 9:00 AM – 6:00 PM<br />
                Saturday: 10:00 AM – 4:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>

        </div>

        {/* Right Side: Contact Form */}
        <div className="contact-form-wrapper">
          <h2 className="form-title">Send Us a Message</h2>

          {status === 'success' && (
            <div className="form-alert form-alert-success">
              <CheckCircle size={18} />
              <span>Message sent successfully via WhatsApp!</span>
            </div>
          )}
          {status === 'error' && (
            <div className="form-alert form-alert-error">
              <span>⚠ {errorMsg}</span>
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" className="contact-input" placeholder="Your name" required value={formData.name} onChange={handleChange} />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" className="contact-input" placeholder="your@gmail.com" required value={formData.email} onChange={handleChange} />
            </div>

            <div className="input-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" className="contact-input" placeholder="Message subject" required value={formData.subject} onChange={handleChange} />
            </div>

            <div className="input-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" className="contact-textarea" placeholder="Write your message here..." required value={formData.message} onChange={handleChange}></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={status === 'sending'} aria-label="Send Message">
              {status === 'sending' ? (
                <>
                  <span>Sending...</span>
                  <Loader2 size={18} className="spin-icon" />
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;