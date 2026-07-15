# Ola Amr - Portfolio Website

Personal portfolio with a pixel-pastel aesthetic, scroll animations, dark mode, and dense content that actually shows what I've done.

## Running

Open `index.html` in any browser. No build step required.

For local dev with live reload:
```bash
python3 -m http.server 8000
# or
npx serve .
```

## Structure

```
index.html    - content and structure
styles.css    - all styling, theming, responsive layout
app.js        - GSAP scroll animations, terminal typing, particles, dark mode
```

## Features

- Page load animation with pixel grid
- Scroll progress indicator
- Dark/light mode toggle (persists via localStorage)
- Terminal typing effect cycling through achievements
- GSAP-powered scroll-triggered animations with stagger
- Pixel particle system (canvas, pauses when tab hidden)
- Pixel wave SVG section dividers
- Animated pixel desk scene (monitor, cat, plant, mug)
- Project category filtering
- Card hover sparkle effects
- Responsive mobile nav overlay
- Parallax background grid
- 60fps butter (requestAnimationFrame, passive listeners)
- prefers-reduced-motion support

## Tech

Pure HTML, CSS, vanilla JS. External deps loaded via CDN:
- Google Fonts (Press Start 2P, Inter, JetBrains Mono)
- GSAP + ScrollTrigger (animation library)

## Sections

1. Hero - terminal, pixel scene, floating skill tags
2. About - bio, stats card, skills grid
3. Projects - filterable masonry grid with 9 projects
4. Experience - detailed timeline with dates and bullet points
5. Achievements - scholarship/award highlight cards
6. Contact - email, LinkedIn, GitHub
