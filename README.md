# Kirthiggan Saravanan — Portfolio

Personal portfolio for Kirthiggan Saravanan, a final-year Bachelor of Artificial Intelligence (Honours) student at Universiti Teknologi Malaysia.

Built with React, [vinext](https://vinext.dev) (Next.js App Router API on Vite), and Tailwind CSS v4.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # development server
npm run build      # production build
npx vinext start   # serve the production build on http://localhost:3000
npm run typecheck  # TypeScript check
```

## Where to edit content

All personal content lives in `app/portfolio-config.ts`:

- `profile`: name, headline, intro, contact links, resume path
- `projects`: case studies (each one also gets a page at `/projects/<slug>`)
- `achievements`, `education`, `certifications`, `skillGroups`, `strengths`

Anything that still needs details is written as `TODO: ...`. It renders as a dashed placeholder on the site and appears in the "Details still to be added" box on the case-study page. Replace these before publishing.

To add a project image, put the file in `public/projects/` and set `image` on that project to its path. Remove the `todo` entries once their items are filled in.

The resume is served from `public/resume/Kirthiggan-Saravanan-Resume.pdf`. Replace the file to update the download.

## Structure

```
app/
  layout.tsx              metadata, fonts, root HTML
  page.tsx                home page (sections in order)
  projects/[slug]/page.tsx  case-study pages (statically generated)
  not-found.tsx
  globals.css             design tokens, layout, responsive and reduced-motion rules
  portfolio-config.ts     all personal content
components/               one component per section, plus header, footer and icons
public/                   resume, fonts, favicon
```

The contact section has no form. It links to email directly and offers a copy-address button, so nothing is submitted to a server that doesn't exist.
