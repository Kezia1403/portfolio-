import Reveal from '../components/Reveal.jsx';
import { experience } from '../data/experience.js';
export default function Experience() {
  return (
    <section id="experience" className="section tint-sage">
      <div className="wrap">
        <Reveal><h2>Achievements and experience</h2></Reveal>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.title}>
              <span className={`dot c-${e.color}`} aria-hidden="true" />
              <Reveal className="event"><h3>{e.title}</h3><p>{e.detail}</p><p className="tbd">{e.meta}</p></Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
