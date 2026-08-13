import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <p style={{ fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
              Abotula Renuka
            </p>
            <p>© {new Date().getFullYear()} Abotula Renuka. All rights reserved.</p>
          </div>

          <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top">
            Back to Top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
