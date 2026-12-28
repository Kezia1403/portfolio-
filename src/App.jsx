import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import PageHead from './components/PageHead.jsx';
import ComputerField from './components/ComputerField.jsx';
import Nav from './components/Nav.jsx';
import { BackToTop, CursorRing, Entrance } from './components/Extras.jsx';
import Hero from './sections/Hero.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import About from './sections/About.jsx';
import Education from './sections/Education.jsx';
import Experience from './sections/Experience.jsx';
import Contact from './sections/Contact.jsx';
import { pages } from './data/pages.js';
import { profile } from './data/profile.js';

const views = {
  home: <Hero />,
  projects: <Projects />,
  skills: <Skills />,
  about: <About />,
  journey: <><Education /><Experience /></>,
  contact: <Contact />,
};
// A different page transition for each page.
const enter = {
  home: { opacity: 0 }, projects: { opacity: 0, x: 60 }, skills: { opacity: 0, scale: 0.97 },
  about: { opacity: 0, y: 30 }, journey: { opacity: 0, x: -60 }, contact: { opacity: 0, y: -30 },
};
const current = () => (Object.hasOwn(views, location.hash.slice(1)) ? location.hash.slice(1) : 'home');

export default function App() {
  const [page, setPage] = useState(current);
  useEffect(() => {
    const change = () => { setPage(current()); window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    const label = pages.find(([id]) => id === page)?.[1];
    document.title = label ? `${label} | ${profile.name}` : `${profile.name} | Data Science Portfolio`;
  }, [page]);
  const next = pages[pages.findIndex(([id]) => id === page) + 1];

  return (
    <MotionConfig reducedMotion="user">
      <button className="skip" onClick={() => document.getElementById('main').focus()}>Skip to content</button>
      <ComputerField />
      <Entrance />
      <CursorRing />
      <Nav page={page} />
      <motion.main id="main" tabIndex={-1} key={page} initial={enter[page]} animate={{ opacity: 1, x: 0, y: 0, scale: 1 }} transition={{ duration: 0.45 }}>
        {page !== 'home' && <PageHead page={page} />}
        {views[page]}
        {page !== 'home' && next && <p className="wrap next"><a className="btn btn-outline" href={`#${next[0]}`}>Next: {next[1]} →</a></p>}
      </motion.main>
      <footer className="wrap footer">© {new Date().getFullYear()} {profile.name}</footer>
      <BackToTop />
    </MotionConfig>
  );
}
