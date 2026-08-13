import React from 'react';
import { Heart, BookOpen, FileCode2, Sparkles } from 'lucide-react';

export default function Interests() {
  const interestsData = [
    {
      id: 'py-coding',
      title: 'Python Coding',
      icon: FileCode2,
      description: 'Enthusiastic about writing clean Python scripts, building analytical algorithms, and solving computational problems.',
      tag: 'Technical Practice',
    },
    {
      id: 'reading',
      title: 'Reading Books',
      icon: BookOpen,
      description: 'Dedicated to continuous personal growth, exploring financial insights, business concepts, and intellectual literature.',
      tag: 'Personal Growth',
    },
  ];

  return (
    <section id="interests" className="section" style={{ backgroundColor: 'white' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Heart size={14} /> Passions & Hobbies
          </div>
          <h2 className="section-title">Interests</h2>
          <p className="section-subtitle">
            Activities and intellectual pursuits that inspire my analytical mindset and continuous learning.
          </p>
        </div>

        <div className="interests-grid">
          {interestsData.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.id} className="interest-card">
                <div className="interest-icon-wrap">
                  <IconComponent size={30} />
                </div>
                <div className="interest-content">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
