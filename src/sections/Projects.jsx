import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GitHubActivity from '../components/GitHubActivity.jsx';
import Reveal from '../components/Reveal.jsx';
import ProjectArt from '../components/ProjectArt.jsx';
import { ArrowUpRight, Github, X } from '../components/Icons.jsx';
import { projects, moreProjects } from '../data/projects.js';
import { profile } from '../data/profile.js';

const Cover = ({ p }) => (
  <div className="cover">
    {p.screenshots[0] ? <img src={p.screenshots[0]} alt={`${p.title} screenshot`} loading="lazy" />
      : <ProjectArt kind={p.art} />}
  </div>
);
const Source = ({ p }) => p.repo
  ? <a className="btn btn-small btn-fill" href={p.repo} target="_blank" rel="noreferrer"><Github size={16} />View source</a>
  : <a className="btn btn-small btn-outline" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub profile</a>;

const tilt = (e) => {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 4}deg`);
  e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -4}deg`);
};
const untilt = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };

function Modal({ p, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const last = document.activeElement;
    document.body.style.overflow = 'hidden';
    ref.current.querySelector('.close').focus();
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const f = ref.current.querySelectorAll('a[href],button');
      const first = f[0], end = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; last?.focus(); };
  }, [onClose]);
  const block = (h, body) => <><h4>{h}</h4>{body}</>;
  return (
    <motion.div className="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div ref={ref} className="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle" initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 30 }} onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close project details"><X /></button>
        <div className={`modal-head c-${p.color}`}><Cover p={p} /></div>
        <div className="modal-body">
          <h3 id="mtitle">{p.title}</h3>
          {p.status && <p className="status">{p.status}: not yet verified as running</p>}
          {block('Problem', <p>{p.problem}</p>)}
          {block('Objective', <p>{p.objective}</p>)}
          {block('My contribution', <p>{p.contribution}</p>)}
          {block('Technologies', <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>)}
          {p.results.length > 0 && block('Results', <ul className="stats">{p.results.map(([n, l]) => <li key={l}><b>{n}</b>{l}</li>)}</ul>)}
          {p.screenshots.length > 0 && block('Screenshots', <div className="shots">{p.screenshots.map((s) => <img key={s} src={s} alt={`${p.title} screen`} loading="lazy" />)}</div>)}
          <div className="actions"><Source p={p} /></div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  const close = useRef(() => setOpen(null)).current;
  return (
    <section id="projects" className="section tint-lavender">
      <div className="wrap">
        <Reveal><h2>Featured projects</h2><p className="lede">Work across machine learning, data analytics, NLP and web development.</p></Reveal>
        <div className="grid">
          {projects.map((p, i) => (
            <Reveal key={p.id} className={p.lead ? 'lead' : ''} from={p.lead ? 'up' : i % 2 ? 'left' : 'right'}>
              <article className={`card c-${p.color}`} onPointerMove={tilt} onPointerLeave={untilt}>
                <Cover p={p} />
                <div className="card-body">
                  {(p.lead || p.status) && <span className="pill">{p.lead ? 'Lead project' : p.status}</span>}
                  <h3>{p.title}</h3>
                  {p.subtitle && <p className="sub">{p.subtitle}</p>}
                  <p>{p.summary}</p>
                  {p.lead && <ul className="stats">{p.results.map(([n, l]) => <li key={l}><b>{n}</b>{l}</li>)}</ul>}
                  <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="actions">
                    <button className="btn btn-small btn-outline" onClick={() => setOpen(p)} aria-label={`View details of ${p.title}`}>View details<ArrowUpRight size={16} /></button>
                    <Source p={p} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal><h3 className="more-title">More projects and practical work</h3></Reveal>
        <ul className="more">
          {moreProjects.map((m) => <li key={m.title}><h4>{m.title}</h4><p>{m.text}</p><small>{m.tech}</small></li>)}
        </ul>
        <Reveal><GitHubActivity /></Reveal>
      </div>
      <AnimatePresence>{open && <Modal p={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
