# Tushar Jadhav — Portfolio v2

Personal portfolio website for **Tushar Jadhav**, a final-year B.Tech Computer Science & Engineering student building full-stack web applications and AI-powered products.

## Tech Stack

- **Framework:** Next.js 16 (App Router, static generation)
- **UI & Language:** React 19, TypeScript 5, Tailwind CSS v4
- **Typography:** Geist & Geist Mono (`next/font/google`)
- **Animations:** Motion 12 (`motion/react`)
- **UI Primitives & Icons:** Radix UI (`Tooltip`, `Accordion`, `Separator`), Lucide React

## Architecture & Highlights

- **Centralized Data Layer:** [`src/data/portfolio-data.ts`](src/data/portfolio-data.ts) serves as the single source of truth for profile metadata, projects, case studies, skills, experience, achievements, education, certifications, and dock items.
- **9-Section Homepage:** Hero, About, Featured Projects Bento Grid, Technical Skills, Experience Accordion, Achievements & Leadership, Education, Certifications, and Contact (with `FlickeringGrid`).
- **Floating macOS-Style Dock:** Interactive spring magnification dock (`BASE_SIZE=40`, `MAGNIFICATION=68`, `DISTANCE=120`) with Radix tooltips, `IntersectionObserver` active section dot, full keyboard accessibility, `prefers-reduced-motion` support, and a mobile touch bar.
- **Static Project Case Studies:** Dynamic `/projects/[slug]` routes generated statically via `generateStaticParams` with `generateMetadata` and JSON-LD structured data.
- **Accessibility & SEO:** Semantic landmarks, skip-to-content navigation, accessible header fallback, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, and `Person` / `SoftwareApplication` JSON-LD schemas.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables (Optional)

Create `.env.local` if you want to set the canonical deployment URL for metadata, `sitemap.xml`, and `robots.txt`:

```env
NEXT_PUBLIC_PORTFOLIO_URL=https://your-deployment-url.vercel.app
```

## Verification Scripts

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Attribution

Portions of `BlurFade`, `FlickeringGrid`, and `FloatingDock` are adapted from [Magic UI Portfolio](https://github.com/magicuidesign/portfolio) (MIT License). See [`LICENSE_MAGIC_UI`](LICENSE_MAGIC_UI).
