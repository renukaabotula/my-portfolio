import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setErrorMsg('');
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    // Reset banner after 6 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <section id="contact" className="section" style={{ backgroundColor: 'white' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={14} /> Get In Touch
          </div>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Feel free to reach out for career opportunities, inquiries, or professional networking.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Column */}
          <div className="contact-info-list">
            <a href="mailto:renukaabotula@gmail.com" className="contact-card-item">
              <div className="contact-icon-box">
                <Mail size={24} />
              </div>
              <div>
                <span className="contact-detail-title">Email Address</span>
                <p className="contact-detail-value">renukaabotula@gmail.com</p>
              </div>
            </a>

            <a href="tel:8688517390" className="contact-card-item">
              <div className="contact-icon-box">
                <Phone size={24} />
              </div>
              <div>
                <span className="contact-detail-title">Phone Number</span>
                <p className="contact-detail-value">8688517390</p>
              </div>
            </a>

            <div className="contact-card-item">
              <div className="contact-icon-box">
                <MapPin size={24} />
              </div>
              <div>
                <span className="contact-detail-title">Location</span>
                <p className="contact-detail-value">Regidi, Amadalavalasa, Vijayanagaram, Andhra Pradesh</p>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="contact-form-card">
            {isSubmitted && (
              <div className="form-success-banner">
                <CheckCircle size={22} />
                <span>Thank you! Your message has been sent successfully.</span>
              </div>
            )}

            {errorMsg && (
              <div style={{ padding: '0.85rem 1rem', backgroundColor: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '8px', color: '#991b1b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Your Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="form-input"
                  placeholder="Inquiry or opportunity subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
