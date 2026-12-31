import { useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { NAV, PERSON } from '../content';
import { useTheme } from '../lib/useTheme';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-name" href="#top" onClick={() => setOpen(false)}>{PERSON.name}</a>
        <nav id="site-nav" className={open ? 'nav nav-open' : 'nav'} aria-label="Main">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <a href={PERSON.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Résumé</a>
        </nav>
        <button type="button" className="icon-button" onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}>
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
        <button type="button" className="icon-button menu-button" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
