import Reveal from '../components/Reveal.jsx';
export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <Reveal><h2>Education</h2></Reveal>
        <Reveal className="edu">
          <p className="year">2024 – Present</p>
          <div><h3>B.Tech, Computer Science and Engineering (Data Science)</h3><p>St. Vincent Pallotti College of Engineering, Nagpur</p><p className="course">Coursework: Data Science, Database Management Systems, Artificial Intelligence, Information Security, Analysis of Algorithms, Mathematics for Data Science</p></div>
        </Reveal>
      </div>
    </section>
  );
}
