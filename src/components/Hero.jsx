import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="hero hero-reputation">
      <div className="hero-bg" aria-hidden="true"></div>
      <div className="hero-news-overlay" aria-hidden="true"></div>
      <div className="hero-vignette" aria-hidden="true"></div>

      <div className="hero-rep-content">
        <div className="hero-rep-grid">
          <div className="rep-left">
            <h1 className="hero-headline">
              <span className="typing">Ria Jeanel Dagalea</span>
            </h1>
            <p className="hero-subline">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer non nisl non metus malesuada venenatis. Curabitur euismod arcu at vulputate finibus.
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="rep-btn primary">Let’s Talk</a>
              <a href="#projects" className="rep-btn ghost">Start Project</a>
            </div>
          </div>

          <div className="rep-right">
            <div className="rep-portrait">
              <img src="/ria.png" alt="Ria portrait" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
