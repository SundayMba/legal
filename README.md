# Adeyemi & Associates — Legal Practitioners & Chambers

A modern, high-end marketing website for a full-service law firm, built with React + Vite.
The design uses a deep-navy / brass-gold identity, an elegant serif/sans type pairing
(Cormorant Garamond + Inter), generous whitespace, and tasteful scroll-reveal motion.

> **Note:** the brand ("Adeyemi & Associates") and all copy are placeholders.
> Update everything from a single file — see *Rebranding* below.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Pages

| Route             | Page            |
| ----------------- | --------------- |
| `/`               | Home            |
| `/about`          | About the firm  |
| `/practice-areas` | Practice Areas  |
| `/team`           | Our People      |
| `/insights`       | Insights / Blog |
| `/contact`        | Contact + form  |

## Project structure

```
src/
  data/site.js          ← single source of truth for ALL content
  components/            ← Navbar, Footer, PageHero, CtaBand, Reveal, ScrollToTop
  pages/                 ← Home, About, Practice, Team, Insights, Contact, NotFound
  index.css              ← design system (colors, type, buttons, helpers)
  App.css                ← component + page styles
  App.jsx                ← routes + layout
```

## Rebranding

Almost everything is data-driven. Edit **`src/data/site.js`** to change:

- firm name, tagline, phone, email, address, office hours, socials
- navigation links
- practice areas, team members, insights/articles
- testimonials, milestones, accolades, headline stats

Colors and typography live as CSS variables at the top of **`src/index.css`**
(`--ink`, `--gold`, `--cream`, fonts, spacing). Swap the team/portrait placeholders
(currently rendered as monogram tiles) for real photos in the relevant components.

## Notes

- The contact form is **front-end only** — wire `submit()` in `src/pages/Contact.jsx`
  to your backend or a form service (Formspree, Resend, etc.).
- Routing uses `BrowserRouter`; configure your host to serve `index.html` for all
  routes (SPA fallback) when deploying.
- Respects `prefers-reduced-motion`.
