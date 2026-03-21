import { useEffect, useRef, useState } from 'react';
import './index.css';

const STATS = [
  { value: 15, suffix: '+', label: 'Projects Built' },
  { value: 2, suffix: '+', label: 'Years Experience' },
  { value: 8, suffix: '+', label: 'Technologies' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
];

const useCounter = (target, duration = 1800, shouldStart = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldStart) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, shouldStart]);
  return count;
};

const StatCard = ({ value, suffix, label, shouldStart }) => {
  const count = useCounter(value, 1800, shouldStart);
  return (
    <div className="stat-card">
      <span className="stat-value">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
};

const AboutPage = () => {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page-container" ref={sectionRef}>
      <div className="about-profile-about-section reveal-left">
        <div className="about-img-wrapper">
          <img
            src="https://res.cloudinary.com/dx10xo1p6/image/upload/v1710970706/show_ucyvog.png"
            alt="Vijay Simha Reddy"
            className="about-profileImage"
          />
          <div className="about-img-ring" aria-hidden="true" />
        </div>
      </div>

      <div className="about-data reveal-right">
        <h1 className="about-options-heading">
          About <span className="about-options-highlight">Me</span>
        </h1>
        <h3 className="about-sub-heading">AI-Powered Full Stack Developer</h3>
        <p className="about-info">
          I'm a full stack developer with a passion for AI-driven applications. I specialize in building RAG (Retrieval-Augmented Generation) systems, intelligent chatbots, and scalable web platforms using React, Node.js, Python, and modern AI APIs. My approach combines clean architecture with cutting-edge AI tooling to deliver products that are both powerful and maintainable. I'm always exploring new ways to embed intelligence into software.
        </p>

        <div className="about-stats">
          {STATS.map(s => (
            <StatCard key={s.label} {...s} shouldStart={started} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
