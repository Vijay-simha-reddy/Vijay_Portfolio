import { useState, useEffect } from 'react';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import './index.css';

const TYPING_PHRASES = [
  'Full Stack Developer',
  'AI Chatbot Builder',
  'React + Node.js Dev',
  'RAG System Engineer',
];

const TECH_PILLS = ['React', 'Node.js', 'Python', 'MongoDB', 'LangChain', 'OpenAI API'];

const HomePage = () => {
  const [text, setText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isAdding, setIsAdding] = useState(true);

  useEffect(() => {
    const phrase = TYPING_PHRASES[phraseIdx];
    const delay = isAdding ? 80 : 40;

    const timer = setTimeout(() => {
      if (isAdding) {
        if (text.length < phrase.length) {
          setText(phrase.slice(0, text.length + 1));
        } else {
          setTimeout(() => setIsAdding(false), 1200);
        }
      } else {
        if (text.length > 0) {
          setText(text.slice(0, -1));
        } else {
          setPhraseIdx(i => (i + 1) % TYPING_PHRASES.length);
          setIsAdding(true);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isAdding, phraseIdx]);

  return (
    <div className="home-page-container">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-orb" aria-hidden="true" />

      <div className="home-information-section">
        <div className="introduction-section reveal-left">
          <div className="available-badge">
            <span className="badge-dot" />
            Available for work
          </div>

          <p className="greeting-text">Hello, I'm</p>
          <h1 className="first-heading-info">Vijay Simha Reddy</h1>

          <h3 className="third-heading-info">
            I build&nbsp;<span className="highlight-domain">{text}<span className="cursor-blink">|</span></span>
          </h3>

          <p className="summary-info">
            AI-powered full stack developer specializing in RAG architectures, intelligent chatbots, and scalable web applications. I turn complex requirements into clean, performant products.
          </p>

          <div className="tech-pills">
            {TECH_PILLS.map(pill => (
              <span key={pill} className="tech-pill">{pill}</span>
            ))}
          </div>

          <div className="hero-cta-group">
            <a className="download-link" href="VijaySimhaReddyDacharam.pdf" download="VijaySimhaReddyDacharam.pdf">
              Resume <FiDownload className="btn-icon" />
            </a>
            <a className="cta-outline" href="#projects">
              See Projects <FiArrowRight className="btn-icon" />
            </a>
          </div>
        </div>

        <div className="image-section device-version profile-pic-section reveal-right">
          <div className="profile-img-wrapper">
            <img
              src="https://res.cloudinary.com/dx10xo1p6/image/upload/v1710969550/Seriously___-removebg-preview_keylsn.png"
              alt="Vijay Simha Reddy"
              className="home-profile-img"
            />
            <div className="profile-ring" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
