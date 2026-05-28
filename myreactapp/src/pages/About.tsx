import React from 'react';
import { Link } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';

const PROFILE = {
  focusAreas: [
    {
      title: 'Full-Stack Product Development',
      desc: 'I build complete web experiences from the interface down to the API layer, keeping the product usable, maintainable, and ready to grow.',
    },
    {
      title: 'Frontend Craft',
      desc: 'I care about responsive layouts, smooth interaction, readable components, and interfaces that feel polished on every screen size.',
    },
    {
      title: 'Backend Foundations',
      desc: 'I design API-ready structures, database models, authentication-ready flows, and server logic that supports real product workflows.',
    },
  ],
  experience: [
    {
      period: '2024 - Present',
      title: 'Full-Stack Software Engineer',
      company: 'Independent Projects',
      desc: 'Building modern web applications, portfolio systems, booking experiences, dashboards, and reusable project templates for real business use cases.',
      tech: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    },
    {
      period: '2023 - 2024',
      title: 'Frontend & UI Engineer',
      company: 'Product-Focused Builds',
      desc: 'Translated product ideas into responsive interfaces with reusable components, clean visual systems, and clear conversion paths.',
      tech: ['React', 'CSS', 'Framer Motion', 'Responsive UI'],
    },
    {
      period: '2022 - 2023',
      title: 'Backend & API Developer',
      company: 'System Foundations',
      desc: 'Worked on API structure, database-backed features, and application logic for projects that needed stable technical foundations.',
      tech: ['Node.js', 'Express', 'REST APIs', 'Databases'],
    },
  ],
  stackGroups: [
    { label: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'CSS', 'Framer Motion'] },
    { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Authentication', 'Python'] },
    { label: 'Data & Tools', items: ['MongoDB', 'PostgreSQL', 'Git', 'Vercel', 'CI/CD'] },
  ],
  values: ['Clear communication', 'Maintainable code', 'Responsive design', 'Practical architecture', 'Consistent delivery', 'Performance-minded builds'],
};

const About: React.FC = () => {
  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <ParticleBackground />
      <section className="section-padding about-profile-section">
        <div className="section-heading-block">
          <span className="section-kicker">About</span>
          <h1 className="section-title">Engineer, Builder, Problem Solver</h1>
          <p>
            I'm Evans, a full-stack software engineer focused on building clean, responsive, and scalable digital products that are practical for users and maintainable for teams.
          </p>
        </div>

        <div className="about-intro-grid">
          <div className="about-profile-card glass-card">
            <span className="section-kicker">How I Work</span>
            <h2>I connect product thinking with clean engineering.</h2>
            <p>
              My work sits at the intersection of frontend detail and backend structure. I like building interfaces that feel modern and intentional, then backing them with systems that are organized enough to support the next version.
            </p>
            <p>
              Whether the goal is a portfolio, booking platform, dashboard, or full product MVP, I focus on the same fundamentals: clear user flows, reusable components, reliable data boundaries, and thoughtful visual polish.
            </p>
          </div>
          <div className="about-values-card glass-card">
            <span className="section-kicker">Working Values</span>
            <div className="about-values-list">
              {PROFILE.values.map((value) => <span key={value}>{value}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-heading-block">
          <span className="section-kicker">Focus</span>
          <h2 className="section-title">What I Bring To Projects</h2>
        </div>
        <div className="feature-grid">
          {PROFILE.focusAreas.map((area) => (
            <div key={area.title} className="glass-card proof-card">
              <span className="proof-marker"></span>
              <h3>{area.title}</h3>
              <p>{area.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding about-experience-section">
        <div className="section-heading-block">
          <span className="section-kicker">Experience</span>
          <h2 className="section-title">Recent Work Direction</h2>
          <p>
            A concise view of the kind of engineering work I have been focused on across product builds, interfaces, APIs, and reusable systems.
          </p>
        </div>
        <div className="about-timeline">
          {PROFILE.experience.map((item) => (
            <article key={`${item.period}-${item.title}`} className="about-timeline-item glass-card">
              <div className="about-timeline-period">{item.period}</div>
              <div>
                <h3>{item.title}</h3>
                <span>{item.company}</span>
                <p>{item.desc}</p>
                <div className="project-tech-tags">
                  {item.tech.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="section-heading-block">
          <span className="section-kicker">Stack</span>
          <h2 className="section-title">Tools I Use</h2>
        </div>
        <div className="about-stack-grid">
          {PROFILE.stackGroups.map((group) => (
            <div key={group.label} className="glass-card">
              <h3>{group.label}</h3>
              <div className="tech-grid">
                {group.items.map((item) => <div key={item} className="tech-card">{item}</div>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding project-cta-band">
        <h2>Want to see how this translates into shipped work?</h2>
        <p>Explore the projects page for case-study style examples and reusable project templates.</p>
        <div className="template-actions" style={{ justifyContent: 'center' }}>
          <Link to="/projects" className="cta-button btn-primary">View Projects</Link>
          <Link to="/contact" className="cta-button btn-outline">Contact Me</Link>
        </div>
      </section>
    </main>
  );
};

export default About;
