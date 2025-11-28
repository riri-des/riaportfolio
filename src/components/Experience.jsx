import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "BSIT Student",
      company: "Western Mindanao State University",
      duration: "August 2022 - Present",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis euismod, lacus non commodo congue, libero nisl vulputate mauris, non aliquet urna velit ut nibh.",
      type: "education",
      icon: <FaGraduationCap />
    }
  ];

  return (
    <section id="experience" className="experience experience-news">
      <div className="experience-news-overlay" aria-hidden="true"></div>
      <div className="experience-vignette" aria-hidden="true"></div>

      <div className="hero-rep-content">
        <h2 className="rep-title">experience</h2>
        <div className="rep-subtitle">Career • Education</div>
        <div className="rep-divider" />
      </div>

      <div className="exp-wrap">
        <div className="exp-timeline">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              className={`exp-card news ${exp.type}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="exp-icon">{exp.icon}</div>
              <div className="exp-body">
                <h3 className="exp-role">{exp.role}</h3>
                <div className="exp-meta">
                  <span className="exp-company">{exp.company}</span>
                  <span className="exp-bullet">•</span>
                  <span className="exp-duration">{exp.duration}</span>
                </div>
                <p className="exp-text">{exp.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
