# Pete McPherson Portfolio

Minimal Astro portfolio site scaffold for Pete McPherson.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Deployment

This site is configured for Cloudflare Pages as a static Astro project.

- Build command: `npm run build`
- Build output directory: `dist`
- Framework preset: `None` or `Astro`

### Cloudflare Pages instructions

1. Connect the repository to Cloudflare Pages.
2. Set the build command to `npm run build`.
3. Set the build output directory to `dist`.
4. Save and deploy.

## Project structure

- `src/pages/` — Astro pages for `/`, `/about`, and `/projects`
- `src/components/` — header, footer, newsletter form, and project cards
- `src/styles/` — Tailwind global styles
- `public/` — static assets, favicon, and robots.txt

## Notes

- All content is placeholder copy and imagery.
- The newsletter form is frontend-only and does not submit data.
