# Building a Static Personal Portfolio

This document outlines the implementation plan for building a modern, accessible, and responsive personal portfolio using vanilla HTML, CSS, and JavaScript.

## Goal Description

The goal is to create a dynamic single-page portfolio that fetches its core content (skills, projects, qualifications, etc.) from a JSON file, making it easy to maintain and update. The portfolio will feature a responsive mobile-first design, dark mode, smooth scrolling, and accessible semantic HTML.

## Proposed Changes

We will create the following files in the `d:/Portfolio` directory:

### Architecture

#### [NEW] [index.html](file:///d:/Portfolio/index.html)
- Main single-page application structure.
- Navigation bar with smooth scroll links and a dark mode toggle.
- Semantic sections: Home, About, Skills, Qualifications, Certifications, Internship, Projects, Contact.
- Download Resume button.
- Contact Form (with simple JS validation).

#### [NEW] [styles.css](file:///d:/Portfolio/styles.css)
- CSS Reset and base variables (for light and dark theme).
- Mobile-first layout using CSS Grid and Flexbox.
- Modern aesthetics with glassmorphism or clean shadows, vibrant high-contrast colors.
- Interactive hover transitions.
- A11y focus outline styles.

#### [NEW] [scripts.js](file:///d:/Portfolio/scripts.js)
- Fetch API call to load `data.json`.
- Dynamic rendering logic for components (cards for projects, skill lists, etc.).
- Event listener for mobile navigation toggle.
- Form validation to prevent empty submissions.
- Dark mode toggle with `localStorage` persistence.

#### [NEW] [data.json](file:///d:/Portfolio/data.json)
- Structured data containing:
  - `skills`
  - `qualifications`
  - `certifications`
  - `internships`
  - `projects` (including titles, descriptions, techs used, links, and image paths).

#### [NEW] [resume.pdf](file:///d:/Portfolio/resume.pdf) / [resume.html](file:///d:/Portfolio/resume.html)
- A sample downloadable resume. For simplicity, we can create a `resume.html` that can be downloaded or just standard download link for a sample file.

#### [NEW] [README.md](file:///d:/Portfolio/README.md)
- Deployment and local testing instructions.

## Open Questions

> [!IMPORTANT]
> 1. Do you prefer a specific color palette for the design (e.g., modern dark theme default vs vibrant light theme)?
> 2. Should the Resume button link to a dummy PDF or a newly created generic HTML resume file?

## Verification Plan

### Manual Verification
- Verify that sections are populated dynamically from `data.json`.
- Test responsive layout at mobile, tablet, and desktop breakpoints.
- Ensure dark mode toggle works and persists across reloads.
- Use a local dev server (e.g., `npx serve` or simply opening the HTML file) to test features.
- Navigate via keyboard (Tab) to verify focus visibility and accessibility.
