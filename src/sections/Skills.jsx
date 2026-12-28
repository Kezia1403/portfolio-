import Reveal from '../components/Reveal.jsx';
import { skills } from '../data/skills.js';
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal><h2>Technical skills</h2></Reveal>
        <div className="skills">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={(i % 4) * 0.1} from="pop" className={`skill c-${s.color}`}>
              <h3>{s.group}</h3>
              <ul className="tags">{s.items.map((t, k) => <li key={t} style={{ animationDelay: `${0.4 + i * 0.08 + k * 0.05}s` }}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
