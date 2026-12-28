import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { EmailLink, GitHubLink, LinkedInLink, ResumeButton } from '../components/Links.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState({});
  const [note, setNote] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (v.name.trim().length < 2) x.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = 'Please enter a valid email address.';
    if (v.message.trim().length < 10) x.message = 'Please write at least 10 characters.';
    setErr(x); setNote('');
    if (Object.keys(x).length) { e.currentTarget.elements[Object.keys(x)[0]].focus(); return; }
    if (!profile.email) { setNote('My email address has not been added yet, so this form cannot open a message. Please reach me on GitHub.'); return; }
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${v.name}`)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}\n${v.email}`)}`;
    setNote('Your email app should open with the message ready. Press send there to deliver it.');
  };
  const field = (id, label, props) => {
    const Tag = props.rows ? 'textarea' : 'input';
    return (
      <label htmlFor={id}>{label}
        <Tag id={id} name={id} value={v[id]} onChange={(e) => setV({ ...v, [id]: e.target.value })} aria-invalid={!!err[id]} aria-describedby={err[id] ? `${id}-e` : undefined} {...props} />
        {err[id] && <span id={`${id}-e`} className="error">{err[id]}</span>}
      </label>
    );
  };
  return (
    <section id="contact" className="section contact">
      <div className="wrap split">
        <Reveal>
          <h2>Let’s talk</h2>
          <p className="lede">I’m looking for Data Analyst and Data Science internships.</p>
          <div className="socials col"><EmailLink /><LinkedInLink /><GitHubLink /></div>
          <div className="actions"><ResumeButton /></div>
        </Reveal>
        <Reveal>
          <form noValidate onSubmit={submit}>
            {field('name', 'Name', { autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('message', 'Message', { rows: 5 })}
            <button className="btn btn-fill" type="submit">Open in email app</button>
            <p role="status" className="status">{note}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
