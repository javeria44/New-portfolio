# Javeria Sajid — Portfolio

A modern, responsive personal portfolio built with **React + Vite**, styled with **Tailwind CSS**, animated with **Framer Motion**, and featuring a **3D wireframe centerpiece** built with **react-three-fiber / three.js**.

Design direction: a quiet, "luxury atelier" palette — near‑black ink background, muted antique gold, and a deep oxblood accent — paired with an elegant serif (Fraunces) against a clean sans (Manrope) and a monospace utility face (JetBrains Mono) for labels. Sections are framed like chapters (I–VI) of a portfolio book.

## ✨ Features

- Fully responsive layout (mobile, tablet, desktop)
- Interactive 3D hero: a rotating gold wireframe polyhedron that responds to mouse movement
- 3D tilt-on-hover cards for skills and projects
- Scroll-reveal animations throughout (Framer Motion)
- Semantic HTML, accessible focus states, `prefers-reduced-motion` support
- Content sourced from a single `src/data/content.js` file — easy to update

## 🗂 Project Structure

```
javeria-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Hero3D.jsx        # 3D canvas (react-three-fiber)
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Hackathons.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── content.js        # All resume/profile content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

## ✏️ Customizing Content

Everything text-based (name, summary, skills, projects, certifications, hackathons, education, languages) lives in **`src/data/content.js`**. Edit that file and the whole site updates — no need to touch component code.

Colors and fonts live in **`tailwind.config.js`** under `theme.extend.colors` / `fontFamily`.

## 🌐 Deployment

### Vercel
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — Vercel gives you a live URL automatically.

### Netlify
1. Push to GitHub.
2. New site from Git on [app.netlify.com](https://app.netlify.com).
3. Build command: `npm run build`, publish directory: `dist`.

### GitHub Pages
1. `npm install -D gh-pages`
2. Add to `package.json`: `"homepage": "https://<username>.github.io/<repo>"` and a script `"deploy": "gh-pages -d dist"`.
3. `npm run build && npm run deploy`.

## 📦 Suggested GitHub Repo Setup

```bash
git init
git add .
git commit -m "Initial commit: personal portfolio"
git branch -M main
git remote add origin https://github.com/javeria44/portfolio.git
git push -u origin main
```

## 🧰 Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- three.js + @react-three/fiber + @react-three/drei
- react-icons

---
Built by Javeria Sajid — Frontend / React Developer.
