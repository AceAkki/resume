# Akshay Patil — Resume

A web-based resume for sharing my experience, education, skills, and projects. The site offers an interactive alternative to a traditional résumé, with options to view and download the PDF.

## Resume screenshots

### Desktop

![Desktop view of the resume homepage](public/images/resume-desktop-home.png)

![Desktop view of the resume experience and skills sections](public/images/resume-desktop-sections.png)

### Mobile

![Mobile view of the resume homepage](public/images/resume-mobile-home.png)

## View and download

- **Live resume:** [resumeakki.netlify.app](https://resumeakki.netlify.app/)
- **PDF:** Select **Download PDF** on the live page.

## About

I’m Akshay Patil, a frontend developer focused on building responsive web experiences with React, TypeScript, and JavaScript. This site presents my résumé, experience, education, skills, and selected projects.

## Features

- Resume overview and professional introduction
- Experience, education, skills, and projects
- PDF download
- Responsive design
- Light and dark themes
- Interactive command-line panel

## Run locally

### Requirements

- Node.js
- npm

### Setup

```bash
git clone https://github.com/AceAkki/resume.git
cd resume
npm install
npm run dev
```

Vite will display the local development address in the terminal.

## Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project files

- `src/App.tsx` — Main resume page and interactive elements
- `public/` — Static assets, including the screenshots shown above
- `index.html` — App entry point
- `package.json` — Dependencies and npm scripts
- `vite.config.js` — Vite configuration
- `eslint.config.js` — ESLint configuration
- `tsconfig.json` — TypeScript configuration
