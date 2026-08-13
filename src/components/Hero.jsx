import React from 'react';
import { ArrowRight, Mail, MapPin, User, Sparkles, Code2, TrendingUp } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-pill">
              <span className="pill-dot"></span>
              <span>Available for Full-Time Roles</span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span>Abotula Renuka</span>
            </h1>

            <p className="hero-bio">
              A highly driven recent business school graduate seeking a full-time position in finance where I can use my knowledge of market analytics to help an organization improve profitability.
            </p>

            <div className="hero-actions">
              <a
                href="#skills"
                onClick={(e) => handleScrollTo(e, '#skills')}
                className="btn btn-primary"
              >
                View My Skills <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="btn btn-secondary"
              >
                <Mail size={18} /> Contact Me
              </a>
            </div>
          </div>

          <div className="hero-avatar-wrapper">
            <div className="avatar-card">
              <div className="avatar-image-placeholder">
                <User size={84} strokeWidth={1.5} />
              </div>
              <h3 className="avatar-name">Abotula Renuka</h3>
              <p className="avatar-role">Finance & Market Analytics Professional</p>
              
              <div className="avatar-location">
                <MapPin size={15} color="hsl(217, 91%, 60%)" />
                <span>Regidi, Amadalavalasa, AP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
