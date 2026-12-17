# NickDevs Portfolio

Personal portfolio for Romnick S. Sevilla — full-stack web developer. Built with **Next.js 16** (App Router), **React 19**, **TypeScript**, and **Tailwind CSS 3**. Fully static, deployed on Vercel.

**Live site:** [https://nickdevs.vercel.app](https://nickdevs.vercel.app)

## Design

Editorial-engineer layout: a full-width hero with a positioning line and clear CTAs, selected work featured first in a two-column grid, earlier projects in a quiet archive list, then experience, skills, certifications, education, and contact. Warm-stone palette with a teal accent, PT Serif headings, Geist body text, light/dark themes, and a single static background. One subtle entrance animation, no decorative background effects.

## Structure

```
src/
  app/
    layout.tsx        # Fonts, metadata, JSON-LD, theme bootstrap, analytics
    page.tsx          # Hero + all sections + footer (server component)
    globals.css       # Design tokens (light/dark), base styles, static background
    robots.ts         # /robots.txt
    sitemap.ts        # /sitemap.xml
  components/
    Nav.tsx           # Sticky nav, scrollspy, mobile menu, theme toggle (client)
    WorkGrid.tsx      # Selected work grid + archive list + gallery state (client)
    GalleryModal.tsx  # Fullscreen gallery with keyboard/swipe navigation (client)
    ContactForm.tsx   # Formspree contact form (client)
    ThemeProvider.tsx # Theme toggle context
  data/
    aboutme.ts        # Name, headline, description, links, availability
    portfolio.ts      # Projects; set `featured: true` for the Selected Work grid
    experience.ts     # Work history
    technical-skills.ts
    certification.ts
    education.ts
    section-order.ts  # Section ids/labels/order used by the nav
    title-description.ts # SEO title/description
  lib/constants.ts    # SITE_URL, blur placeholder
```

All content lives in `src/data/`. Project images go in `public/project-images/{name}/` as `.webp` and are referenced from `src/data/portfolio.ts`.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static output, deployable to Vercel as-is
```

## Deploying to Vercel

Push the repo and import it in Vercel; the default Next.js preset works with no extra configuration. Change the production domain in `src/lib/constants.ts` (`SITE_URL`) and update `metadataBase`/OG URLs accordingly if you move off `nickdevs.vercel.app`.

## License

MIT — see [LICENSE](LICENSE).
