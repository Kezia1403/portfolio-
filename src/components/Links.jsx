import { Download, Github, Linkedin, Mail } from './Icons.jsx';
import { profile } from '../data/profile.js';

function Item({ href, icon: Icon, label, className, ...rest }) {
  if (!href) return <span className={`${className} is-pending`} title="To be added"><Icon size={18} aria-hidden="true" />{label} (soon)</span>;
  return <a className={className} href={href} {...rest}><Icon size={18} aria-hidden="true" />{label}</a>;
}
const external = { target: '_blank', rel: 'noreferrer' };
export const ResumeButton = () => <Item href={profile.resume} icon={Download} label="Download Resume" className="btn btn-outline" download />;
export const GitHubLink = ({ className = 'textlink' }) => <Item href={profile.github} icon={Github} label="GitHub" className={className} {...external} />;
export const LinkedInLink = ({ className = 'textlink' }) => <Item href={profile.linkedin} icon={Linkedin} label="LinkedIn" className={className} {...external} />;
export const EmailLink = ({ className = 'textlink' }) => <Item href={profile.email && `mailto:${profile.email}`} icon={Mail} label="Email" className={className} />;
