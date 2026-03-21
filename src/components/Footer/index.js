import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './index.css';

const Footer = () => (
  <footer className="footer-container">
    <div className="footer-inner">
      <div className="footer-brand">
        <span className="footer-logo">Portfolio<span className="footer-logo-dot">.</span></span>
        <p className="footer-tagline">
          AI-Powered Full Stack Developer — Building intelligent, scalable web experiences.
        </p>
      </div>

      <div className="footer-links">
        <a href="#home" className="footer-nav-link">Home</a>
        <a href="#about" className="footer-nav-link">About</a>
        <a href="#skills" className="footer-nav-link">Skills</a>
        <a href="#ai" className="footer-nav-link">AI</a>
        <a href="#projects" className="footer-nav-link">Projects</a>
        <a href="#contact" className="footer-nav-link">Contact</a>
      </div>

      <div className="footer-socials">
        <a href="https://github.com/Vijay-simha-reddy/" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="GitHub">
          <FiGithub />
        </a>
        <a href="https://www.linkedin.com/in/vijay-simha-reddy007/" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="LinkedIn">
          <FiLinkedin />
        </a>
        <a href="mailto:vijaysimha1007@gmail.com" className="footer-social-btn" aria-label="Email">
          <FiMail />
        </a>
      </div>
    </div>

    <div className="footer-bottom">
      <div className="footer-divider" />
      <p className="footer-copy">
        Built by <span className="footer-name">Vijay Simha Reddy</span> &copy; {new Date().getFullYear()}. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
