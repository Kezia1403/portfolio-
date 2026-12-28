# Project Requirements: Kezia Sara Kuriakose Portfolio

## 1. Objective
A recruiter-ready, frontend-only portfolio that supports applications for Data Analyst and Data Science internships.

## 2. Functional requirements
| ID | Requirement |
|----|-------------|
| F1 | Sticky interactive navigation with a mobile menu and back-to-top button |
| F2 | Hero with name, role, tagline, introduction, availability label, project and resume buttons, GitHub and LinkedIn links, and an original abstract visual (no photo or likeness) |
| F3 | Six project cards, each with a detail modal: problem, objective, contribution, technologies, results, screenshots, source link |
| F4 | Skills grouped by category, without percentages, editable in one data file |
| F5 | About, Education, Achievements and Experience, and Contact sections |
| F6 | Resume download |
| F7 | Validated contact form that opens a pre-filled `mailto:` message and never claims a message was sent |
| F8 | Smooth scrolling, scroll reveals, animated headings, hover effects, subtle cursor interaction, page entrance |

## 3. Content rules
- No invented statistics, results, contributions, events or dates.
- Missing items are visibly marked placeholders. A missing URL renders as disabled text, never a broken link.
- Daily Weather Digest is marked "In progress" until a successful workflow run is verified.
- Power BI and every other listed skill is shown only if Kezia can explain it in an interview.

## 4. Non-functional requirements
- **Responsive:** 1440, 1280, 768 and 390 px widths, with no horizontal scroll.
- **Accessibility:** WCAG 2.1 AA contrast, keyboard operation, visible focus, focus-trapped modals, `prefers-reduced-motion` support. Custom cursor only on fine pointers.
- **Performance:** target Lighthouse 90+ on mobile; lazy-loaded images.
- **Security:** no secrets, keys or credentials in the repository or Git history.
- **Maintainability:** content lives in `src/data/`, separate from components.

## 5. Technology stack
Design: technical editorial (IBM Plex, grid background, indigo accent) with light and dark themes; a quote and its own animation on each page. Fonts are bundled. The Projects page loads GitHub activity from github-contributions-api.jogruber.de, a third-party service.

React, Vite, JavaScript, CSS, Framer Motion, Lucide React. No backend. React Router only if needed.

## 6. Website pages (hash routes: home, projects, skills, about, journey, contact)
1. Hero
2. Featured Projects (EduPath / EduMarg leads)
3. Technical Skills
4. About Me
5. Education
6. Achievements and Experience
7. Contact

## 7. Browser compatibility
Current and previous major versions of Chrome, Edge, Firefox and Safari, including iOS Safari and Android Chrome.

## 8. Deployment requirements
- GitHub repository `kezia-portfolio`, branch `main`.
- Vercel, framework preset Vite, build `npm run build`, output `dist`.
- No localhost URLs. SPA rewrite only if routing is added.
- Deployment counts as complete only after the live URL is tested.

## 9. Open items from Kezia
- [ ] Email and LinkedIn URL
- [ ] Resume PDF
- [ ] Repository URL and screenshots for each project
- [ ] Problem statement and personal contribution for each project
- [ ] Hackathon certificate links
- [ ] Confirmed skills list, including Power BI
- [ ] Weather workflow run evidence
