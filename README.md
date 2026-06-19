# SCARA EDU - Marketing Website

An open-source educational kit-style website for the SCARA Vision-Guided
Color-Sorting Robot. Built with **React + Vite + Tailwind CSS**, deployed
to **GitHub Pages**.

Live demo (after deploy): `https://devid143123.github.io/scara-website/`

## Tech Stack
- React 18 + React Router 6
- Vite 5
- Tailwind CSS 3
- Deployed to GitHub Pages via `gh-pages`

## Project structure
```
.
+-- index.html            <- HTML shell with SEO and OpenGraph tags
+-- vite.config.js        <- Vite config (base path = '/scara-website/')
+-- tailwind.config.js    <- Tailwind theme: primary teal, accent orange
+-- public/images/        <- All robot photos and graphs
+-- src/
    +-- main.jsx          <- Entry, HashRouter setup
    +-- index.css         <- Tailwind directives and custom components
    +-- components/
    |   +-- Layout.jsx    <- Header, footer, mobile drawer
    +-- pages/
        +-- Home.jsx
        +-- Robot.jsx
        +-- Demo.jsx
        +-- Team.jsx
        +-- Contact.jsx
```

## Local development

Requires **Node.js >= 18**.

```bash
# Install dependencies (once)
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production (creates dist/)
npm run build

# Preview production build locally
npm run preview
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g., `scara-website`).
2. Push this folder to the repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SCARA EDU website"
   git branch -M main
   git remote add origin https://github.com/Devid143123/scara-website.git
   git push -u origin main
   ```
3. Verify that `vite.config.js` has the correct `base` path
   (default: `/scara-website/`). If your repo has a different name, edit
   this and rebuild.
4. Deploy:
   ```bash
   npm run build
   npm run deploy
   ```
5. In GitHub settings -> Pages, set source to `gh-pages` branch.
6. Open `https://devid143123.github.io/scara-website/`.

## What to edit before going live

- **YouTube video ID** in `src/pages/Demo.jsx` (search for `YOUR_VIDEO_ID`).
- **Email addresses** in `src/pages/Contact.jsx` if they need to change.
- **Robot photo** in `public/images/hero-robot.jpg` if you want a different one.

## License
MIT. Same authors as the main thesis repository.
