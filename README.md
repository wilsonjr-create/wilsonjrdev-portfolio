# Wilson Wanderley — Engineering Portfolio

Personal software engineering portfolio with English, Portuguese and Spanish interfaces, interactive project galleries and an original canvas-based optical-fiber animation.

**Live site:** [wilsonjrdev-portfolio.vercel.app](https://wilsonjrdev-portfolio.vercel.app/)

## Featured projects

- **WJ Logistics** — Java / Spring Boot logistics platform and interactive public demonstration.
- **WJRFIN** — multi-tenant financial management demonstration built with Next.js and PostgreSQL.

Project descriptions distinguish demonstration environments from locally validated infrastructure. Screenshots are taken from the respective projects.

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
- `src/app/page.tsx` — responsive portfolio and accessible image galleries.
- `src/app/fiber-field.tsx` — original optical-fiber canvas animation; respects reduced-motion preferences and pauses when not visible.
- `src/app/globals.css` — visual system and responsive layout.
- `public/images` — real profile and project screenshots.
- `public/cv` — current English and Spanish Europass-style CVs, a Portuguese CV and an Ireland-specific CV.

Deployed on Vercel.
