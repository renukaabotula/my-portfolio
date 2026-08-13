import React from 'react';
import { Target, TrendingUp, Code, Globe, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Target size={14} /> Profile Overview
          </div>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A concise overview of my career focus, educational background, and core capabilities.
          </p>
        </div>

        <div className="about-grid">
          <div className="objective-card">
            <div className="objective-title">
              <TrendingUp size={22} />
              <span>Career Objective</span>
            </div>
            <p className="objective-text">
              "I am a highly driven recent business school graduate seeking a full-time position in finance where I can use my knowledge of market analytics to help an organization improve profitability."
            </p>
          </div>

          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="highlight-icon">
                <TrendingUp size={24} />
              </div>
              <div className="highlight-content">
                <h4>Market & Financial Analytics</h4>
                <p>Focused on applying market data insights and analytics to drive financial growth and business profitability.</p>
              </div>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <Code size={24} />
              </div>
              <div className="highlight-content">
                <h4>Technical Foundation</h4>
                <p>Engineering background providing strong analytical, logical, and computational problem-solving abilities.</p>
              </div>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <Globe size={24} />
              </div>
              <div className="highlight-content">
                <h4>Effective Communication</h4>
                <p>Full proficiency in English and Telugu (Reading, Writing, and Speaking) for professional collaboration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
