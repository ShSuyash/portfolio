# Shreyansh Suyash - Personal Portfolio Website

A modern, fast, professional, responsive, and hostable static portfolio website representing the profile of **Shreyansh Suyash** as a Computational Biologist and AI Researcher.

## Features

- **Redesigned Aesthetics**: Minimalist look with customized glassmorphism cards, linear gradient accents, and premium dark/light mode toggle.
- **Theme Switcher**: Fully functional Light / Dark mode switcher with settings persistence in `localStorage`.
- **Canvas Physics Particle Network**: An interactive HTML5 Canvas background mimicking a biological neural/molecular network that responds to mouse movements.
- **Dynamic Typing Animation**: Smooth typing carousel in the Hero section describing professional roles.
- **Vertical Time-Line**: Responsive vertical timeline to highlight professional and research positions.
- **Interactive Badge System**: Skills categorized and showcased via hovering pills.
- **Responsive Layout**: Designed mobile-first for all viewport sizes (mobiles, tablets, laptops, widescreen displays).
- **PDF Resume Embed**: Inline PDF viewer in the resume section with direct download fallback option.
- **Accessible Design**: Keyboard navigation outlines, proper ARIA labels, semantic HTML tags, and high-contrast color ratios.
- **SEO & Social Optimization**: Built-in Open Graph (OG) and Twitter meta tags, static sitemap, manifest file, and custom 404 page.

## File Structure

```
.
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── manifest.json
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   └── profile-placeholder.svg
│   └── icons/
│       └── logo.svg
└── resume/
    └── Shreyansh_Suyash_Resume.pdf
```

## Setup & Local Development

No build steps are required. To view and test the website locally:

1. Clone or download the repository.
2. Serve the directory using any local web server (e.g. Python's built-in server):
   ```bash
   python3 -m http.server 8000
   ```
3. Open your browser and navigate to `http://localhost:8000`.

## Deployment

The project is ready for immediate deployment on any static hosting platform. Simply upload the root folder to:
- **GitHub Pages** (Enable Pages under settings pointing to the root directory)
- **Netlify**
- **Vercel**
- **Cloudflare Pages**
