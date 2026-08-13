import React from 'react';
import { Code, Terminal, Cpu, CheckCircle2 } from 'lucide-react';

export default function Skills() {
  const skillsData = [
    {
      id: 'c-prog',
      name: 'C Programming',
      level: 'Core Competency',
      progress: 85,
      icon: Terminal,
      description: 'Solid understanding of procedural programming logic, pointers, memory structures, and fundamental algorithms.',
    },
    {
      id: 'py-basics',
      name: 'Python Basics',
      level: 'Foundational Competency',
      progress: 80,
      icon: Code,
      description: 'Proficiency in Python syntax, data structures (lists, dicts), control flows, scripting, and basic computational tasks.',
    },
    {
      id: 'java-basics',
      name: 'Java Basics',
      level: 'Foundational Competency',
      progress: 75,
      icon: Cpu,
      description: 'Understanding of Object-Oriented Programming (OOP) principles, class structures, inheritance, and core Java syntax.',
    },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Code size={14} /> Technical Expertise
          </div>
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">
            Programming languages and technical competencies developed through academic studies and coding practice.
          </p>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <div key={skill.id} className="skill-card">
                <div className="skill-header">
                  <div className="skill-icon-box">
                    <IconComponent size={28} />
                  </div>
                  <div>
                    <h3 className="skill-name">{skill.name}</h3>
                    <span className="skill-level-tag">{skill.level}</span>
                  </div>
                </div>

                <p className="skill-description">{skill.description}</p>

                <div className="skill-progress-bg">
                  <div
                    className="skill-progress-fill"
                    style={{ width: `${skill.progress}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
