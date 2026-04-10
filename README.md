# Personal Portfolio

A sleek, responsive, and data-driven single-page personal portfolio.

## Features
- **Data-Driven Content**: Update your content, skills, and projects by simply editing `data/data.json`. No need to touch HTML!
- **Dark Mode**: Comes with a built-in dark/light theme switch that remembers user preference.
- **Mobile First & Accessible**: Accessible, semantic HTML, keyboard navigable, and responsive from mobile to desktop.
- **Interactive Visuals**: Sleek CSS shapes and micro-animations, all performed via vanilla CSS (no heavy libraries needed).
- **Downloadable Resume**: Clicking the Resume button natively provides a minimal `.pdf` without needing backend architecture!

## Usage

1. Open `data/data.json` to change the details: names, emails, roles, schools, social handles, or add/remove projects.
2. Replace `assets/resume.pdf` with your actual PDF resume! Ensure the file is named right (or edit `index.html` nav link to point to yours).

### Running the App
Since it uses `fetch()` to load `data/data.json`, some browsers block reading local JSON files via the `file://` protocol due to CORS policy. 

To run properly:
- **VSCode**: Install the "Live Server" extension and hit "Go Live".
- **Node**: Run `npx serve .` in this domain from the terminal.
- **Python**: Run `python -m http.server 8000` via the terminal and visit `localhost:8000`.

## Deployment
Upload all files in this directory to a static hosting site like Vercel, Netlify, or GitHub Pages. The simple file structure guarantees an immediate build!
