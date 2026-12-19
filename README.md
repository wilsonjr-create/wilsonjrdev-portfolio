# Wilson Wanderley — Engineering Portfolio

Personal software engineering portfolio with English, Portuguese and Spanish interfaces, interactive project galleries, an interactive technology strip and an original, page-wide canvas-based optical-fiber animation.

**Live site:** [wilsonjrdev-portfolio.vercel.app](https://wilsonjrdev-portfolio.vercel.app/)

## Featured projects

- **WJ Logistics** — Java / Spring Boot logistics platform and interactive public demonstration.
- **Wilson Comando** — Java / Spring Boot institutional management platform, Next.js interface, PostgreSQL persistence and optional local AI. The anonymized source is public; 462 local checks passed. No externally hosted demo is provided.

Project descriptions distinguish demonstration environments from locally validated infrastructure. The project screenshots show their original frontends. WJ Logistics device previews were rendered locally at 820 × 1180 and 390 × 844 with fictional data. Wilson Comando screenshots were captured from the isolated public demo with an empty database at desktop (1904 × 909), tablet (565 × 813) and mobile (377 × 817) dimensions. No institutional or production account or records are shown. Each device can be expanded independently.

## Development

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run lint
npm run build
```

## Structure

- `src/app/content.ts` — localized portfolio content and project configuration.
- `src/app/page.tsx` — responsive portfolio layout.
- `src/app/project-gallery.tsx` — three-device project previews, desktop gallery tabs and accessible image dialogs.
- `src/app/contact-section.tsx` — localized email, copy-to-clipboard and direct social links.
- `src/app/fiber-field.tsx` — viewport-sized optical-fiber canvas background across the entire site, with pointer and scroll parallax; respects reduced-motion preferences and pauses when not visible.
- `src/app/technology-strip.tsx` — frame-based TypeScript animation, pointer dragging, keyboard navigation, hover/focus pausing and reduced-motion support.
- `src/app/globals.css` — visual system and responsive layout.
- `public/images` — real profile and project screenshots; technology marks from Devicon 2.18.0 (MIT, see `DEVICON-LICENSE.txt`).
- `public/cv` — current English and Spanish Europass-style CVs, a Portuguese CV and an Ireland-specific CV.

Deployed on Vercel.
