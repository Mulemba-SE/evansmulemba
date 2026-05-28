import React from 'react';
import ParticleBackground from '../components/ParticleBackground';

const Contact: React.FC = () => {
  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <ParticleBackground />
      <section className="section-padding" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 200px)' }}>
        <div style={{ width: '100%', maxWidth: '700px', textAlign: 'center' }}>
          <h1 className="section-title">Let's Connect</h1>
          <p style={{ fontSize: '0.98rem', lineHeight: '1.7', color: 'var(--text-muted)', marginBottom: '50px' }}>
            Have a project in mind, an exciting opportunity, or just want to say hi?
            Feel free to reach out via the form below. I'm always open to new collaborations and discussions.
          </p>
          <form className="contact-form glass-card" onSubmit={(e) => e.preventDefault()} style={{ padding: '40px', textAlign: 'left' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
              <input type="text" placeholder="Your Name" required style={{ padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-dark)', color: 'var(--text-main)' }} />
              <input type="email" placeholder="Your Email" required style={{ padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-dark)', color: 'var(--text-main)' }} />
            </div>
            <input type="text" placeholder="Subject" required style={{ padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-dark)', color: 'var(--text-main)', marginTop: '20px' }} />
            <textarea placeholder="Your Message" rows={6} required style={{ padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-dark)', color: 'var(--text-main)', marginTop: '20px', resize: 'vertical' }}></textarea>
            <button type="submit" className="cta-button btn-primary" style={{ marginTop: '30px', width: '100%' }}>Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
