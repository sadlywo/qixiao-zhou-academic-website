# Qixiao Zhou Academic Website

A clean academic portfolio built with Next.js, TypeScript, Tailwind CSS, and the App Router. The site is designed for static deployment on Vercel, Netlify, or GitHub Pages.

## Project Structure

```text
app/                 Route pages, metadata, and global styles
components/          Reusable layout, navigation, and academic-record UI
data/                Typed academic content: profile, research, papers, projects, patents, awards, CV
lib/                 Small helpers for filtering, sorting, class names, and base paths
public/              Public images and other static assets
tests/               Content, localization, publication, and browser smoke tests
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build And Verify

```bash
npm run lint
npm test
npm run build
```

The build uses `output: "export"` and writes a static site to `out/`.

## Deployment

### Vercel

1. Import this repository into Vercel.
2. Use the default framework preset for Next.js.
3. Build command: `npm run build`.
4. Output directory: `out`.

### Netlify

1. Create a new site from the repository.
2. Build command: `npm run build`.
3. Publish directory: `out`.

### GitHub Pages

For a user or organization site, run:

```bash
npm run build
```

For a project site hosted under a repository path, set the base path before building:

```bash
$env:NEXT_PUBLIC_BASE_PATH="/repository-name"; npm run build
```

Then publish the generated `out/` directory through your preferred GitHub Pages workflow.

## Updating Content

- Profile and contact links: edit `data/profile.ts`.
- Publications: edit `data/publications.ts`; set `selected: true` for homepage papers.
- Projects: edit `data/projects.ts`.
- Patents and software copyrights: edit `data/patents.ts`.
- Awards: edit `data/awards.ts`.
- CV page content: edit `data/cv.ts`.
- Bilingual interface copy: edit `data/home-copy.ts`.

The public CV page intentionally provides a privacy-safe academic summary. Private recruitment documents and non-academic personal information are not stored in this repository.
