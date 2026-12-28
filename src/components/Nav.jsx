import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from './Icons.jsx';
import { pages } from '../data/pages.js';

export default function Nav({ page }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const flip = () => {
    const t = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch { /* storage unavailable */ }
    setTheme(t);
  };
  useEffect(() => { setOpen(false); }, [page]);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);
  return (
    <header className="nav">
      <nav className="wrap nav-in" aria-label="Main">
        <a href="#home" className="logo">KEZIA <span>/</span> SARA</a>
        <button className="theme" onClick={flip} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <ul id="menu" className={open ? 'open' : ''}>
          {pages.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} aria-current={page === id ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
