import React from 'react';
import { Languages as LanguagesIcon, CheckCircle2, MessageSquare, BookOpen, PenTool } from 'lucide-react';

export default function Languages() {
  const languageData = [
    {
      id: 'telugu',
      language: 'Telugu',
      proficiency: 'Native / Primary',
      skills: ['Read', 'Write', 'Speak'],
    },
    {
      id: 'english',
      language: 'English',
      proficiency: 'Professional Working',
      skills: ['Read', 'Write', 'Speak'],
    },
  ];

  return (
    <section id="languages" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <LanguagesIcon size={14} /> Communication
          </div>
          <h2 className="section-title">Languages</h2>
          <p className="section-subtitle">
            Multilingual capabilities facilitating effective teamwork and professional communication.
          </p>
        </div>

        <div className="languages-grid">
          {languageData.map((item) => (
            <div key={item.id} className="language-card">
              <div className="language-header">
                <h3 className="language-title">{item.language}</h3>
                <span className="language-prof-pill">{item.proficiency}</span>
              </div>

              <div className="skills-tags-row">
                {item.skills.map((skill, index) => (
                  <span key={index} className="lang-tag">
                    <CheckCircle2 size={15} color="var(--emerald-primary)" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
