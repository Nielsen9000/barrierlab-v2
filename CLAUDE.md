# BarrierLab V2 — Project Context

## Project overview
Redesign of shop.barrierlab.co as a cinematic, scroll-driven portfolio piece.
Premium skincare brand. Direction: Editorial pink/neutral, scientific/clean aesthetic.

## Design system

### Colors
--bg-primary: #fafaf7
--bg-secondary: #f5f1ed
--bg-accent: #f7e8e3
--text-primary: #1a1a1a
--text-secondary: #6b6460
--accent-pink: #d4a09a
--accent-muted: #b8a89f
--border: #e8e0db

### Typography
- Headings: Fraunces (Google Fonts, serif)
- Body: Inter (Google Fonts, sans-serif)
- Heading weight: 400-500
- Body weight: 400

### Spacing
- Generous whitespace
- Sections: 120px vertical padding minimum
- Container: max-width 1400px

### Motion principles
- Subtle, never dramatic
- Page entrance: typography fades up sequentially
- Scroll reveals: elements fade up as they enter viewport
- Hover states: gentle scale and shadow
- The scroll barrier animation is the centerpiece — frame crossfades driven by scroll

## Key assets
- 5 scroll animation frames in assets/frames/ (16:9 aspect ratio)
- frame-1-problem.jpg (damaged barrier)
- frame-2-cleanse.jpg (gentle cleansing)
- frame-3-treat.jpg (active treatment with glow)
- frame-4-repair.jpg (structural repair with lattice)
- frame-5-result.jpg (fully healed)

## Build rules
1. Single HTML/CSS/JS file structure (one index.html, one styles.css, one script.js)
2. Mobile responsive from the start
3. No external framework dependencies beyond Google Fonts
4. Performance-first: lazy load images, optimize videos
5. Every section uses IntersectionObserver for scroll reveals
