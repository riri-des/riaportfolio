import React from 'react';
import { motion } from 'framer-motion';
import { FaReact } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiSupabase, SiFlutter, SiDart } from 'react-icons/si';

const Projects = () => {
  const projects = [
    {
      title: "Premoda Mobile App",
      description: "PREMODA is a professional mobile application that revolutionizes online shopping through AI-powered virtual try-on technology. Users can realistically preview how clothing items will look on them before making purchases, reducing returns and improving shopping confidence.",
      tech: [
        { name: "Flutter", icon: <SiFlutter /> },
        { name: "Dart", icon: <SiDart /> },
        { name: "Supabase", icon: <SiSupabase /> }
      ],
      image: "/premoda-app.png",
      liveLink: "#",
      githubLink: "#",
      category: "Mobile App"
    },
    {
      title: "Premoda Web Admin",
      description: "PREMODA Web Admin Dashboard is the administrative interface for the PREMODA mobile application ecosystem. This web-based dashboard enables administrators to manage products, monitor virtual try-on analytics, and oversee the complete e-commerce platform that powers the mobile app's virtual try-on functionality for online shoppers.",
      tech: [
        { name: "Next.js", icon: <SiNextdotjs /> },
        { name: "TypeScript", icon: <SiTypescript /> },
        { name: "Supabase", icon: <SiSupabase /> }
      ],
      image: "/premoda-web.png",
      liveLink: "#",
      githubLink: "#",
      category: "Web Admin"
    }
  ];
                   
  return (
    <section id="projects" className="projects projects-news">
      <div className="projects-news-overlay" aria-hidden="true"></div>
      <div className="projects-vignette" aria-hidden="true"></div>

      <div className="hero-rep-content">
        <h2 className="rep-title">projects</h2>
        <div className="rep-subtitle">Featured • Recent</div>
        <div className="rep-divider" />
      </div>

      <div className="proj-grid">
        {projects.length > 0 && (
          <motion.article
            className="proj-feature"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="proj-media">
              <img src={projects[0].image} alt={projects[0].title} loading="lazy" />
              <span className="proj-badge">Featured</span>
            </div>
            <div className="proj-body">
              <h3 className="proj-title">{projects[0].title}</h3>
              <p className="proj-desc">{projects[0].description}</p>
              <div className="proj-tags">
                {projects[0].tech.map((t, i) => (
                  <span key={i} className="proj-tag">{t.icon}<span className="tag-name">{t.name}</span></span>
                ))}
              </div>
              <div className="proj-actions">
                <a href={projects[0].liveLink} target="_blank" rel="noopener noreferrer" className="rep-btn">Live</a>
                <a href={projects[0].githubLink} target="_blank" rel="noopener noreferrer" className="rep-btn ghost">GitHub</a>
              </div>
            </div>
          </motion.article>
        )}

        <div className="proj-clips">
          {projects.slice(1).map((p, idx) => (
            <motion.article
              key={p.title}
              className="proj-clip"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <div className="clip-media">
                <img src={p.image} alt={p.title} loading="lazy" />
              </div>
              <div className="clip-body">
                <h4 className="clip-title">{p.title}</h4>
                <p className="clip-desc">{p.description}</p>
                <div className="clip-tags">
                  {p.tech.map((t, i) => (
                    <span key={i} className="proj-tag sm">{t.icon}<span className="tag-name">{t.name}</span></span>
                  ))}
                </div>
                <div className="clip-actions">
                  <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="rep-btn">Live</a>
                  <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="rep-btn ghost">Code</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      
    </section>
  );
};

export default Projects;
