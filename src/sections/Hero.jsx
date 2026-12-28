import { motion } from 'framer-motion';
import Character from '../components/Character.jsx';
import { ResumeButton, GitHubLink, LinkedInLink } from '../components/Links.jsx';
import { profile } from '../data/profile.js';

const up = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

export default function Hero() {
  return (
    <section id="home" className="home">
      <div className="hero wrap">
      <motion.div className="hero-text" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}>
        <motion.p className="badge" variants={up}><i aria-hidden="true" />Open to AI and Data Analytics internships</motion.p>
        <motion.p className="name" variants={up}>{profile.name}</motion.p>
        <motion.h1 variants={up}>Turning data into insights, <span>ideas into innovation.</span></motion.h1>
        <motion.p className="role" variants={up}>{profile.role}</motion.p>
        <motion.p className="intro" variants={up}>{profile.intro}</motion.p>
        <motion.div className="actions" variants={up}>
          <a className="btn btn-fill" href="#projects">View My Projects</a>
          <ResumeButton />
        </motion.div>
        <motion.div className="socials" variants={up}><GitHubLink /><LinkedInLink /></motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
        <Character />
      </motion.div>
      </div>
    </section>
  );
}
