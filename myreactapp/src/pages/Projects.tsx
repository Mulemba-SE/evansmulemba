import React from 'react';
import { Link } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';

const CONTACT_MAILTO = 'mailto:contact@apexevans.com';

interface ProjectData {
  id: number;
  title: string;
  category: string;
  desc: string;
  role: string;
  outcome: string;
  tech: string[];
  features: string[];
  link: string;
  github: string;
}

interface TemplateData {
  title: string;
  category: string;
  desc: string;
  bestFor: string;
  stack: string[];
}

const PROJECT_LIST: ProjectData[] = [
  {
    id: 1,
    title: 'Sorted Kitchen',
    category: 'Hospitality Platform',
    desc: 'A polished chef booking, recipe browsing, and event planning website designed for a premium food-service brand.',
    role: 'Full-stack developer',
    outcome: 'Created a scalable foundation for bookings, content, customer inquiries, and future admin workflows.',
    tech: ['React', 'Node.js', 'MongoDB', 'Responsive UI'],
    features: ['Chef booking journey', 'Recipe discovery', 'Event planning sections', 'Contact conversion flow'],
    link: CONTACT_MAILTO,
    github: CONTACT_MAILTO,
  },
  {
    id: 2,
    title: 'Analytics Control Center',
    category: 'Dashboard System',
    desc: 'A dashboard concept for tracking business metrics, visualizing operational data, and reviewing user activity.',
    role: 'Frontend architecture and UI implementation',
    outcome: 'Built reusable dashboard patterns for metrics, charts, filters, and data-heavy views.',
    tech: ['React', 'TypeScript', 'Charts', 'REST APIs'],
    features: ['Metric cards', 'Activity views', 'Filterable reports', 'Responsive dashboard grid'],
    link: CONTACT_MAILTO,
    github: CONTACT_MAILTO,
  },
  {
    id: 3,
    title: 'Commerce Starter',
    category: 'E-Commerce Template',
    desc: 'A storefront structure for product catalogs, product details, promotions, and checkout-ready customer journeys.',
    role: 'Full-stack product builder',
    outcome: 'Prepared a reusable commerce foundation that can be adapted for retail, digital products, or service packages.',
    tech: ['Next.js', 'Stripe-ready', 'Database Models', 'SEO'],
    features: ['Product grid', 'Product detail pages', 'Cart-ready structure', 'Promotion sections'],
    link: CONTACT_MAILTO,
    github: CONTACT_MAILTO,
  },
  {
    id: 4,
    title: 'Portfolio System',
    category: 'Personal Brand Website',
    desc: 'A modern developer/consultant portfolio system with case studies, services, project templates, and contact CTAs.',
    role: 'UI engineer and content strategist',
    outcome: 'Turned a basic portfolio into a professional website that communicates credibility and clear service value.',
    tech: ['React', 'Framer Motion', 'CSS', 'tsParticles'],
    features: ['Animated hero', 'Case study sections', 'Reusable content arrays', 'Responsive card systems'],
    link: CONTACT_MAILTO,
    github: CONTACT_MAILTO,
  },
];

const TEMPLATE_LIBRARY: TemplateData[] = [
  {
    title: 'Booking Website Template',
    category: 'Services',
    desc: 'For chefs, salons, consultants, fitness coaches, and appointment-based businesses.',
    bestFor: 'Businesses that need inquiries, service pages, and structured booking flows.',
    stack: ['React', 'Forms', 'API-ready'],
  },
  {
    title: 'Dashboard Template',
    category: 'Operations',
    desc: 'For admin panels, reporting tools, analytics products, and internal business platforms.',
    bestFor: 'Teams that need clean data views, filters, metrics, and role-based sections.',
    stack: ['React', 'TypeScript', 'Charts'],
  },
  {
    title: 'Storefront Template',
    category: 'Commerce',
    desc: 'For catalogs, digital products, local shops, service packages, and product launches.',
    bestFor: 'Brands that need a product-first buying experience with room for payments.',
    stack: ['Next.js', 'Stripe', 'SEO'],
  },
];

const Projects: React.FC = () => {
  const featuredProject = PROJECT_LIST[0];

  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <ParticleBackground />
      <section className="section-padding projects-hero-section">
        <div className="section-heading-block">
          <span className="section-kicker">Portfolio</span>
          <h1 className="section-title">Projects & Templates</h1>
          <p>
            A curated look at systems I have built, reusable templates I can customize, and the technical thinking behind each project.
          </p>
        </div>

        <div className="project-featured-case glass-card">
          <div>
            <span className="section-kicker">Featured Build</span>
            <h2>{featuredProject.title}</h2>
            <p>{featuredProject.desc}</p>
            <div className="project-meta-grid">
              <div>
                <strong>Role</strong>
                <span>{featuredProject.role}</span>
              </div>
              <div>
                <strong>Outcome</strong>
                <span>{featuredProject.outcome}</span>
              </div>
            </div>
          </div>
          <div className="project-feature-list">
            {featuredProject.features.map((feature) => <span key={feature}>{feature}</span>)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-heading-block">
          <span className="section-kicker">Selected Work</span>
          <h2 className="section-title">Project Case Studies</h2>
          <p>
            Each project is structured around practical business needs: usability, maintainability, responsive design, and room to scale.
          </p>
        </div>
        <div className="projects-showcase-grid">
          {PROJECT_LIST.map((project) => (
            <article key={project.id} className="project-showcase-card glass-card">
              <div className="project-card-topline">
                <span>{project.category}</span>
                <strong>{String(project.id).padStart(2, '0')}</strong>
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="project-detail-block">
                <strong>Role</strong>
                <span>{project.role}</span>
              </div>
              <div className="project-detail-block">
                <strong>Result</strong>
                <span>{project.outcome}</span>
              </div>
              <div className="template-includes">
                {project.features.map((feature) => <span key={feature}>{feature}</span>)}
              </div>
              <div className="project-tech-tags">
                {project.tech.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
              </div>
              <div className="template-actions">
                <a href={project.link} className="cta-button btn-primary">Request Demo</a>
                <a href={project.github} className="cta-button btn-outline">Request Source</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding templates-section">
        <div className="section-heading-block">
          <span className="section-kicker">Reusable Systems</span>
          <h2 className="section-title">Template Library</h2>
          <p>
            These are ready-to-customize foundations for common business needs, built from patterns I already use in finished projects.
          </p>
        </div>
        <div className="templates-grid">
          {TEMPLATE_LIBRARY.map((template) => (
            <article key={template.title} className="template-card glass-card">
              <div className="template-card-header">
                <span>{template.category}</span>
                <strong>{template.title}</strong>
              </div>
              <p>{template.desc}</p>
              <div className="project-detail-block">
                <strong>Best for</strong>
                <span>{template.bestFor}</span>
              </div>
              <div className="project-tech-tags">
                {template.stack.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
              </div>
              <div className="template-actions">
                <Link to="/contact" className="cta-button btn-primary">Customize This</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding project-cta-band">
        <h2>Have a project like one of these?</h2>
        <p>I can adapt an existing template or build a custom system around your exact workflow.</p>
        <Link to="/contact" className="cta-button btn-primary">Start a Conversation</Link>
      </section>
    </main>
  );
};

export default Projects;
