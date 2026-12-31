import { useEffect } from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Nexora from './sections/Nexora';
import Projects from './sections/Projects';
import Background from './sections/Background';
import Contact from './sections/Contact';
import { PERSON } from './content';
import { useAgent } from './lib/agent';

export default function App() {
  const agentReady = useAgent();

  // The sections don't exist yet when the browser first looks for a #link.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero agentReady={agentReady} />
        <Nexora agentReady={agentReady} />
        <Projects />
        <Background />
        <Contact />
      </main>
      <footer className="wrap footer">
        <p>© {new Date().getFullYear()} {PERSON.name}. {PERSON.city}.</p>
      </footer>
    </>
  );
}
