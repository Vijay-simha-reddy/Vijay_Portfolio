import React, { useState, useEffect, useRef } from 'react';
import { IoMenu } from "react-icons/io5";
import { MdOutlineClose } from "react-icons/md";
import HomePage from './components/HomePage/index';
import AboutPage from './components/AboutPage/index';
import SkillsPage from './components/SkillsPage/index';
import ProjectsPage from './components/ProjectsPage/index';
import ContactPage from './components/ContactPage/index';
import AIExpertise from './components/AIExpertise/index';
import WorkingOn from './components/WorkingOn/index';
import Footer from './components/Footer/index';
import CustomCursor from './components/CustomCursor/index';
import ChatBot from './components/ChatBot/index';
import './App.css';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'ai', label: 'AI', href: '#ai' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

function App() {
  const [activeLink, setActiveLink] = useState('home');
  const [menuStatus, setMenuStatus] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');
  const lastScrollY = useRef(0);

  // Theme toggle
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Navbar hide/show on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setNavScrolled(currentY > 50);
      setNavHidden(currentY > lastScrollY.current && currentY > 100);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver — active nav + scroll reveal
  useEffect(() => {
    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    revealEls.forEach(el => revealObserver.observe(el));

    // Active nav section
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveLink(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach(s => sectionObserver.observe(s));

    return () => {
      revealEls.forEach(el => revealObserver.unobserve(el));
      sections.forEach(s => sectionObserver.unobserve(s));
    };
  }, []);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const handleNavClick = (id) => {
    setActiveLink(id);
    setMenuStatus(false);
  };

  const NavLinks = ({ mobile }) => (
    <>
      {NAV_LINKS.map(link => (
        <li key={link.id} className={`nav-item ${activeLink === link.id ? 'active' : ''}`}>
          <a href={link.href} onClick={() => handleNavClick(link.id)}>{link.label}</a>
        </li>
      ))}
      <li className="nav-item-btn">
        <a href="#contact" onClick={() => handleNavClick('contact')}>
          <button type="button" className="contact-button">Hire Me</button>
        </a>
      </li>
    </>
  );

  return (
    <>
      <CustomCursor />
      <ChatBot />
      <div className="components-container">

        {/* Desktop Nav */}
        <div className={`nav-wrapper tab-version-nav ${navHidden ? 'nav-hidden' : ''} ${navScrolled ? 'nav-scrolled' : ''}`}>
          <nav>
            <div className="nav-container">
              <h1 className="main-heading-home-page">Portfolio<span>.</span></h1>
              <ul className="links-list">
                <NavLinks />
              </ul>
              <div className="nav-actions">
                <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
                  {theme === 'dark' ? '☀' : '◑'}
                </button>
              </div>
            </div>
          </nav>
        </div>

        {/* Mobile Nav */}
        <div className={`nav-wrapper mobile-version-nav ${navHidden ? 'nav-hidden' : ''} ${navScrolled ? 'nav-scrolled' : ''}`}>
          <nav>
            <div className="section1-menu">
              <h1 className="main-heading-home-page">Portfolio<span>.</span></h1>
              <div className="nav-actions">
                <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
                  {theme === 'dark' ? '☀' : '◑'}
                </button>
                <button type="button" className="menu-btn" onClick={() => setMenuStatus(s => !s)}>
                  {menuStatus ? <MdOutlineClose /> : <IoMenu />}
                </button>
              </div>
            </div>
            <ul className={`menu-links-list ${menuStatus ? 'menu-on' : 'menu-off'}`}>
              <NavLinks mobile />
            </ul>
          </nav>
        </div>

        {/* Sections */}
        <section id="home">
          <HomePage />
        </section>
        <section id="about">
          <AboutPage />
        </section>
        <section id="skills">
          <SkillsPage />
        </section>
        <section id="ai">
          <AIExpertise />
        </section>
        <section id="projects">
          <ProjectsPage />
        </section>
        <section id="working-on">
          <WorkingOn />
        </section>
        <section id="contact">
          <ContactPage />
        </section>
        <Footer />
      </div>
    </>
  );
}

export default App;
