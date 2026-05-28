import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa';
import ParticleBackground from '../components/ParticleBackground';

const CONTACT_MAILTO = 'mulembaevans37@gmail.com.com';

const EXPERIENCE = [
  {
    period: '2024 - Present',
    title: 'Full-Stack Software Engineer',
    company: 'Independent Projects',
    desc: 'Building responsive web applications, booking platforms, dashboards, and reusable project systems with clean frontend and backend foundations.',
    tech: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
  },
  {
    period: '2023 - 2024',
    title: 'Frontend & UI Engineer',
    company: 'Product Builds',
    desc: 'Turning product ideas into polished, responsive interfaces with reusable components, thoughtful layouts, and clear user journeys.',
    tech: ['React', 'CSS', 'Framer Motion', 'Responsive UI'],
  },
  {
    period: '2022 - 2023',
    title: 'Backend & API Developer',
    company: 'System Foundations',
    desc: 'Designing API structures, data models, and application logic for projects that need reliable technical foundations.',
    tech: ['Express', 'REST APIs', 'Databases', 'Authentication'],
  },
  {
    period: '2021-2022',
    title: 'Network Admin',
    company: 'Keyo Limited',
    desc: 'Developing responsive web pages, scalable and that are dynamic holding and icorporating new features',
    tech: ['Responsive UI', 'REST APIs', 'React'],
  },
];

const PROJECTS = [
  {
    title: 'Sorted Kitchen',
    desc: 'A chef booking, recipe discovery, and event planning platform built around a clean customer journey.',
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Analytics Control Center',
    desc: 'A dashboard system for metrics, reports, filters, and operational data views.',
    tech: ['React', 'TypeScript', 'APIs'],
  },
  {
    title: 'Portfolio System',
    desc: 'A polished personal brand site with case studies, reusable content sections, and responsive presentation.',
    tech: ['React', 'Motion', 'CSS'],
  },
];

const HOME_NAV = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  { href: 'https://github.com/', label: 'GitHub', icon: FaGithub },
  { href: 'https://www.linkedin.com/', label: 'LinkedIn', icon: FaLinkedin },
  { href: `mailto:${CONTACT_MAILTO}`, label: 'Email', icon: FaEnvelope },
  {href: 'https://www.twitter.com/', label: 'Twitter', icon: FaTwitter},
];

const Home: React.FC = () => {
  return (
    <main className="home-minimal">
      <ParticleBackground />

      <div className="home-layout">
        <motion.aside
          className="home-sidebar"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="home-intro-content">
            <p className="home-eyebrow"></p>
            <h1 className="home-title">Evans Mulemba</h1>
            <h2>I build modern full-stack web experiences.</h2>
            <p>
              I'm a full-stack software engineer focused on building responsive interfaces,
              practical backend systems, and polished digital products for real business needs.
            </p>

            <nav className="home-side-nav" aria-label="Home sections">
              {HOME_NAV.map((item) => (
                <a key={item.href} href={item.href}>
                  <span />
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="home-social-links" aria-label="Social links">
              {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  <Icon />
                </a>
              ))}
            </div>

            <div className="home-intro-actions">
              <Link to="/projects" className="cta-button btn-primary">View Projects</Link>
              <Link to="/contact" className="cta-button btn-outline">Contact Me</Link>
            </div>
          </div>
        </motion.aside>

        <div className="home-scroll-content">
          <section id="about" className="home-section home-two-column">
            <div>
              <h2>About</h2>
            </div>
            <div className="home-copy">
              <p>
                I enjoy creating software that feels clear, fast, and useful. My work combines
                frontend craft with backend structure, so the final product is not only visually
                polished but also maintainable underneath.
              </p>
              <p>
                Recently, I have been focused on portfolio systems, booking experiences,
                dashboards, and reusable templates that can be adapted for different businesses.
              </p>
              <div className="home-skill-list">
                {['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'REST APIs'].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </section>

          <section id="experience" className="home-section">
            <div className="home-section-heading">
              <span className="home-section-number">02</span>
              <h2>Experience</h2>
            </div>
            <div className="home-experience-list">
              {EXPERIENCE.map((item) => (
                <article key={`${item.period}-${item.title}`} className="home-experience-item">
                  <span>{item.period}</span>
                  <div>
                    <h3>{item.title} - {item.company}</h3>
                    <p>{item.desc}</p>
                    <div className="home-tech-container project-tech-tags">
                      {item.tech.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="home-section">
            <div className="home-section-heading">
              <span className="home-section-number">03</span>
              <h2>Projects</h2>
            </div>
            <div className="home-project-list">
              {PROJECTS.map((project) => (
                <article key={project.title} className="home-project-item">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="home-tech-container project-tech-tags">
                      {project.tech.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
                    </div>
                  </div>
                  <Link to="/projects">View details</Link>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="home-section home-contact">
            <span className="home-section-number">04</span>
            <h2>Let's build something useful.</h2>
            <p>
              I'm available for full-stack web apps, business websites, dashboard interfaces,
              API integrations, and portfolio systems.
            </p>
            <div className="home-intro-actions">
              <Link to="/contact" className="cta-button btn-primary">Get In Touch</Link>
              <a href={CONTACT_MAILTO} className="cta-button btn-outline">Email Me</a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Home;
