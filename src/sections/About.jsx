import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
function Count({ to }) {
  const [n, setN] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches ? to : 0));
  useEffect(() => {
    if (n >= to) return undefined;
    const t = setTimeout(() => setN(n + 1), 110);
    return () => clearTimeout(t);
  }, [n, to]);
  return <b>{n}</b>;
}
export default function About() {
  return (
    <section id="about" className="section tint-blush">
      <div className="wrap split">
        <Reveal><h2>About me</h2></Reveal>
        <Reveal>
          <p className="big">I’m studying Computer Science and Engineering with a focus on Data Science, and I like finding out what data has to say.</p>
          <p>I’m a B.Tech Computer Science (Data Science) student at St. Vincent Pallotti College of Engineering, Nagpur, seeking an AI and Data Analytics internship.</p>
          <p>I have hands-on experience across the data workflow: collecting, cleaning and validating data, exploratory analysis, feature engineering, and building and comparing machine learning and NLP models.</p>
          <p><strong>Interests:</strong> AI, Machine Learning, Data Analytics, Data Science, NLP, Software Development, Generative AI and Cloud Computing.</p>
          <p><strong>Strengths:</strong> analytical thinking, problem-solving, attention to detail, technical documentation, team collaboration and independent learning.</p>
          <ul className="stats about-stats"><li><Count to={11} />ML, AI and full-stack projects</li><li><Count to={6} />Google Cloud Skill Badges</li><li><b>Finalist</b>IIITM Gwalior hackathon</li></ul>
        </Reveal>
      </div>
    </section>
  );
}
