import React from 'react';
import { FolderGit2, ShoppingBag, Thermometer, ArrowUpRight, BarChart3, Bell, CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const projectsData = [
    {
      id: 'supermarket-sales',
      title: 'Supermarket Sales Prediction',
      category: 'Machine Learning & Sales Analytics',
      icon: ShoppingBag,
      description:
        'Developed a machine learning model to predict supermarket sales using historical sales data. Analysed sales patterns to help improve inventory management and strategic business decisions.',
      tags: ['Machine Learning', 'Sales Forecasting', 'Inventory Optimization', 'Python'],
      highlights: [
        'Historical sales pattern analysis',
        'Demand forecasting for inventory management',
        'Data-driven business decision support',
      ],
    },
    {
      id: 'cold-chain',
      title: 'Cold Chain Monitoring System',
      category: 'Real-Time Environmental Monitoring',
      icon: Thermometer,
      description:
        'Developed a system to monitor temperature and environmental conditions during cold-chain transportation. Helps maintain product quality by providing real-time monitoring and automated alerts for temperature changes.',
      tags: ['Real-Time Monitoring', 'Environmental Sensing', 'Alert System', 'Quality Assurance'],
      highlights: [
        'Real-time temperature & condition tracking',
        'Automated instant alert system for thermal variations',
        'Product quality preservation in transport logistics',
      ],
    },
  ];

  return (
    <section id="projects" className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={14} /> Portfolio Work
          </div>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Key analytical and technical projects highlighting machine learning applications and real-time monitoring systems.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => {
            const IconComponent = project.icon;
            return (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <div className="project-icon-box">
                    <IconComponent size={28} />
                  </div>
                  <div>
                    <span className="project-category">{project.category}</span>
                    <h3 className="project-title">{project.title}</h3>
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-highlights">
                  <h4 className="highlights-heading">Key Features & Impact:</h4>
                  <ul className="highlights-list">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="highlight-check-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
