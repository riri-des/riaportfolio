import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGithub, FaPhp, FaBootstrap, FaGit } from 'react-icons/fa';
import { SiTailwindcss, SiSupabase, SiMysql, SiNextdotjs, SiFlutter } from 'react-icons/si';

const About = () => {
  const skills = [
    {
      category: "Frontend",
      items: [
        { name: "HTML5", icon: <FaHtml5 data-icon="html5" /> },
        { name: "CSS3", icon: <FaCss3Alt data-icon="css3-alt" /> },
        { name: "JavaScript", icon: <FaJs data-icon="js" /> },
        { name: "React", icon: <FaReact data-icon="react" /> },
        { name: "Next.js", icon: <SiNextdotjs data-icon="nextdotjs" /> },
        { name: "Bootstrap", icon: <FaBootstrap data-icon="bootstrap" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss data-icon="tailwindcss" /> },
        { name: "Flutter", icon: <SiFlutter data-icon="flutter" /> }
      ]
    },
    {
      category: "Backend & Database",
      items: [
        { name: "PHP", icon: <FaPhp data-icon="php" /> },
        { name: "MySQL", icon: <SiMysql data-icon="mysql" /> },
        { name: "Supabase", icon: <SiSupabase data-icon="supabase" /> }
      ]
    },
    {
      category: "Tools & Version Control",
      items: [
        { name: "Git", icon: <FaGit data-icon="git" /> },
        { name: "GitHub", icon: <FaGithub data-icon="github" /> }
      ]
    }
  ];


  return (
    <section id="about" className="about about-news">
      <div className="about-news-overlay" aria-hidden="true"></div>
      <div className="about-vignette" aria-hidden="true"></div>

      <div className="hero-rep-content">
        <h2 className="rep-title">about</h2>
        <div className="rep-subtitle">Profile • Background</div>
        <div className="rep-divider" />
      </div>

      <div className="news-wrap">
        <div className="news-article">
          <div className="news-lead">
            <p className="news-lead-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vivamus sit amet justo nec lorem ullamcorper tincidunt. Fusce euismod, nulla a vestibulum sollicitudin, purus sapien ultricies nunc, sed luctus sapien orci a justo. Curabitur tincidunt, sapien vitae tincidunt varius, enim nulla imperdiet lacus, eget pretium purus urna a metus. Etiam facilisis, magna non pharetra bibendum, libero justo tincidunt neque, ut convallis nisl sapien sed lorem.
            </p>
          </div>
          <div className="news-columns">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi faucibus, nibh vitae finibus tempus, velit arcu efficitur nisl, id facilisis justo nisi sed neque. Proin ac orci sit amet augue dapibus gravida. Integer semper, dolor et posuere commodo, lorem arcu consectetur velit, vitae tempor nisl leo sit amet nisl.
            </p>
            <p>
              Nulla facilisi. Sed ac arcu in erat suscipit fermentum. Nam porta, massa nec dignissim vulputate, ipsum lectus facilisis quam, vitae molestie nisl est non ipsum. Maecenas a nisi a erat porta interdum. Curabitur at sem commodo, aliquet ipsum a, suscipit nunc.
            </p>
          </div>
        </div>

        <div className="news-clippings">
          {skills.map((group, gi) => (
            <div key={gi} className="clip-group">
              <h4 className="clip-heading">{group.category}</h4>
              <div className="clip-grid">
                {group.items.map((skill, si) => (
                  <span key={si} className="clip">
                    {skill.icon}
                    <span className="clip-name">{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="news-ticker">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, rep) => {
              const icons = [
                { key: 'html', title: 'HTML5', node: <FaHtml5 /> },
                { key: 'css', title: 'CSS3', node: <FaCss3Alt /> },
                { key: 'js', title: 'JavaScript', node: <FaJs /> },
                { key: 'react', title: 'React', node: <FaReact /> },
                { key: 'next', title: 'Next.js', node: <SiNextdotjs /> },
                { key: 'bootstrap', title: 'Bootstrap', node: <FaBootstrap /> },
                { key: 'tailwind', title: 'Tailwind CSS', node: <SiTailwindcss /> },
                { key: 'flutter', title: 'Flutter', node: <SiFlutter /> },
                { key: 'php', title: 'PHP', node: <FaPhp /> },
                { key: 'mysql', title: 'MySQL', node: <SiMysql /> },
                { key: 'supabase', title: 'Supabase', node: <SiSupabase /> },
                { key: 'git', title: 'Git', node: <FaGit /> },
                { key: 'github', title: 'GitHub', node: <FaGithub /> }
              ];
              return (
                <span className="ticker-strip" key={rep}>
                  {icons.map((it, i) => (
                    <i className={`ticker-icon ti-${it.key}`} key={`${rep}-${i}`} title={it.title} aria-label={it.title}>
                      {it.node}
                    </i>
                  ))}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
