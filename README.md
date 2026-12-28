<div align="center">

# 📊 Kezia Sara Kuriakose — Data Science Portfolio

### Turning data into insights, ideas into innovation.

![React](https://img.shields.io/badge/REACT-UI-2F35B5?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/VITE-BUILD-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JAVASCRIPT-ES-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Framer Motion](https://img.shields.io/badge/FRAMER-MOTION-14151A?style=for-the-badge&logo=framer&logoColor=white)

**Profiles:** [GitHub](https://github.com/Kezia1403) · [LinkedIn](https://www.linkedin.com/in/kezia-sara-kuriakose-919689347/)

<!-- After deploying, remove the arrows around the next line and paste your Vercel address:
**Live site:** https://your-address.vercel.app
-->

</div>

---

![Home page, light theme](docs/screenshots/home-light.png)

## 🎯 About this project

I am a B.Tech Computer Science (Data Science) student at St. Vincent Pallotti College of Engineering, Nagpur, seeking AI, Data Analytics and Data Science internships. This site brings my projects, skills and resume together in one place.

## ✨ Features

| Feature | Details |
|---|---|
| 🧭 Separate pages | Home, Projects, Skills, About, Journey and Contact |
| 🌗 Light and dark themes | Remembers the visitor's choice |
| 🎞️ Page animations | A different entrance on each page, respecting reduced-motion settings |
| 🗂️ Project details | Problem, objective, contribution, technologies and results |
| 📈 GitHub activity | Contribution graph loaded from `github-contributions-api.jogruber.de` |
| 📄 Resume and contact | PDF download and an email-app contact form |
| 📱 Responsive | Laptop, tablet and mobile layouts |

![Projects page, dark theme](docs/screenshots/projects-dark.png)

## 🚀 Featured work

| Project | Highlight |
|---|---|
| **EduPath / EduMarg** | College recommendation prototype using Maharashtra CET/CAP cutoff data |
| **Smart Contract Findings Classification** | Random Forest: 90.50% accuracy with TF-IDF, 86.87% with opcode trigrams |
| **Chest X-ray Classification** | 97.32% accuracy with Random Forest and SMOTE (baseline 95.91%) |
| **EmoSynth** | Mood-based music composer using RoBERTa |
| **Traffic Accident Analysis** | Cleaning, exploratory analysis and visualisation |

## 🛠️ Run it locally

Needs Node.js 22.12 or newer.

```bash
npm install      # install libraries
npm run dev      # start the site
npm run build    # production build in dist/
```

## 📁 Project structure

```
├── public/          resume and project images
├── src/
│   ├── components/  reusable parts
│   ├── sections/    page content
│   ├── data/        projects, skills and profile details
│   └── styles/
└── index.html
```

To add a project, edit `src/data/projects.js`.

## ☁️ Deployment

Import the repository in Vercel with the **Vite** preset, build command `npm run build` and output directory `dist`. Every push to `main` redeploys the site.

## 📜 License

[MIT](LICENSE)
