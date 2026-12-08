# NovaTech Solutions Website

A responsive single-page marketing website for **NovaTech Solutions**, a fictional technology company. It is built with **React** and **Vite** and styled in a modern SaaS look with a navy, white and blue palette.

## Features

- **Hero section** with an animated dashboard mockup, calls to action, key stats and a "trusted by" strip
- **About Us** section with company highlights and core values
- **Services** section with six interactive service cards
- **Portfolio** section showcasing three case studies with results metrics
- **Contact** section with a validated contact form (simulated submission and success state)
- **Sticky navigation bar** that turns solid on scroll, highlights the active section and has a mobile menu
- **Footer** with quick links, contact details and social links
- Smooth scrolling, staggered reveal-on-scroll animations and hover micro-interactions
- Fully responsive layouts for desktop, tablet and mobile
- Accessibility: semantic HTML, skip link, keyboard focus styles, ARIA labels and `prefers-reduced-motion` support

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev) | UI components |
| [Vite](https://vite.dev) | Dev server and production build |
| [lucide-react](https://lucide.dev) | Icon set |
| Plain CSS with custom properties | Styling and design tokens |

## Getting started

Requirements: **Node.js 20.19+** (or 22.12+) and npm.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# create a production build in dist/
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
Novatech_website/
├── index.html                 # HTML entry, fonts and meta tags
├── vite.config.js             # Vite configuration
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx               # React entry point
    ├── App.jsx                # Page composition
    ├── data/
    │   └── content.js         # All site copy: nav links, services, projects...
    ├── hooks/
    │   ├── useReveal.js       # IntersectionObserver for scroll animations
    │   └── useScrollSpy.js    # Active nav link tracking
    ├── styles/
    │   └── global.css         # Design tokens, base styles, utilities
    └── components/
        ├── layout/            # Navbar, Footer
        ├── sections/          # Hero, About, Services, Portfolio, Contact, ContactForm
        └── ui/                # Reusable building blocks: Button, SectionHeader,
                               # Reveal, ServiceCard, ProjectCard, FormField, Logo, SocialIcons
```

## Customization

- **Content:** edit `src/data/content.js` to change the text, services, projects, contact details or navigation without touching components.
- **Colors, fonts and spacing:** change the CSS custom properties at the top of `src/styles/global.css`.
- **Contact form:** `src/components/sections/ContactForm.jsx` simulates a request. To send real messages, replace the `setTimeout` in `handleSubmit` with a call to your API or a form service.

## License

This project is provided for demonstration purposes. NovaTech Solutions and all client names are fictional.
