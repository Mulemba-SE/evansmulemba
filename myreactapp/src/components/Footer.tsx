import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <p>Apex Evans &copy; {new Date().getFullYear()}</p>
      <div className="social-links" style={{ marginTop: '15px' }}>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <a href="mailto:contact@apexevans.com">Email</a>
      </div>
    </footer>
  );
};

export default Footer;
