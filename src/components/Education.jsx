import React from 'react';
import { GraduationCap, Award, Calendar, Building2 } from 'lucide-react';

export default function Education() {
  const educationData = [
    {
      id: 1,
      degree: 'B.Tech (Bachelor of Technology)',
      institution: 'Kakinada Institutions of Engineering Technology',
      score: '6.5 CGPA',
      badgeLabel: 'Graduation',
      description: 'Completed undergraduate degree focusing on engineering fundamentals, logical modeling, and computational problem solving.',
    },
    {
      id: 2,
      degree: 'Intermediate (10+2)',
      institution: 'Setti Tamminaiyudu Junior College',
      score: '897 / 1000 Marks',
      badgeLabel: 'Higher Secondary',
      description: 'Secured high academic performance with strong foundation in mathematics and analytical sciences.',
    },
    {
      id: 3,
      degree: 'SSC (Secondary School Certificate)',
      institution: 'Kandisa ZPH School',
      score: '499 / 600 Marks',
      badgeLabel: 'Secondary School',
      description: 'Completed secondary schooling with distinction in academic performance and core subjects.',
    },
  ];

  return (
    <section id="education" className="section" style={{ backgroundColor: 'white' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <GraduationCap size={14} /> Academic Record
          </div>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            My educational background displayed chronologically with academic performance details.
          </p>
        </div>

        <div className="timeline-container">
          {educationData.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-badge">
                <GraduationCap size={18} />
              </div>
              <div className="timeline-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <h3 className="education-degree">{item.degree}</h3>
                  <span className="score-badge">
                    <Award size={15} /> {item.score}
                  </span>
                </div>
                
                <div className="education-institution">
                  <Building2 size={16} /> {item.institution}
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: '1.6' }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
