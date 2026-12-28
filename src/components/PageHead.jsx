import { motion } from 'framer-motion';
import { pages } from '../data/pages.js';

const step = (gap) => ({ show: { transition: { staggerChildren: gap, delayChildren: 0.15 } } });
// Each page reveals its quote differently.
const styles = {
  projects: [step(0.07), { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0 } }],
  skills: [step(0.16), { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.01 } } }],
  about: [step(0.18), { hidden: { opacity: 0.12 }, show: { opacity: 1, transition: { duration: 0.6 } } }],
  journey: [step(0.1), { hidden: { opacity: 0, filter: 'blur(10px)' }, show: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.7 } } }],
  contact: [step(0.08), { hidden: { opacity: 0, y: 40, rotate: 4 }, show: { opacity: 1, y: 0, rotate: 0 } }],
};

export default function PageHead({ page }) {
  const i = pages.findIndex(([id]) => id === page);
  const [, label, quote] = pages[i];
  const [box, word] = styles[page];
  return (
    <div className={`wrap pagehead head-${page}`}>
      <p className="eyebrow">0{i} / {label}</p>
      <motion.h1 className="quote" initial="hidden" animate="show" variants={box} aria-label={quote}>
        {quote.split(' ').map((w, k) => <motion.span key={k} variants={word} aria-hidden="true">{w} </motion.span>)}
      </motion.h1>
    </div>
  );
}
