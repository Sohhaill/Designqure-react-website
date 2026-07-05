# DesignQure Website

Marketing site for DesignQure — a website design studio for startups, e-commerce brands, and businesses that need premium websites or redesigns.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 (CSS-first config in `src/index.css`)
- React Router v7
- Motion (animations)
- Netlify (hosting + form handling)

## Local development

```bash
npm install
npm run dev      # dev server on http://localhost:3000
```

## Other scripts

```bash
npm run lint     # type-check (tsc --noEmit)
npm run build    # production build to dist/
npm run preview  # serve the production build locally
```

## Structure

- `src/pages/` — route components (`Home`, `ServicePage`)
- `src/data/servicePages.ts` — all service-page copy, SEO metadata, and FAQ content
- `src/data/portfolioProjects.ts` — portfolio entries (images in `public/portfolio/`)
- `src/components/` — layout, homepage sections, SEO helper, UI primitives
- `public/sitemap.xml`, `public/robots.txt` — hand-maintained; update when routes change

See `DESIGN_SYSTEM.md` for the visual style guide and `Guide.MD` for editing conventions and the QA checklist.
