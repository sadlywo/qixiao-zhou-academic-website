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

在 Windows 上也可双击 `start-website.cmd`，然后用任意浏览器访问 `http://127.0.0.1:3000`。预览期间保持终端窗口打开；关闭服务后，本机地址会提示“拒绝连接”。如果端口已被占用，请先关闭之前的预览服务。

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
- Awards: edit `data/awards.ts`; evidence associations: `data/award-evidence.ts`.
- Grant certificate pages: `data/patent-certificates.ts`; honor, conference and additional sport media: `data/portfolio-evidence.ts`.
- Missing or incomplete certificates: `docs/source-audit/missing-certificates.md`.
- CV page content: edit `data/cv.ts`.
- Bilingual interface copy: edit `data/home-copy.ts`.
- Campus leadership, sports and photographs: `data/campus.ts` and `public/images/portfolio/`.
- Homepage news: `data/news.ts` (use event dates supported by the source).
- Complete patent inventory: `data/patent-inventory.ts`; one record per application, with separate publication and grant dates. Use `unknown` when status evidence conflicts.
- Patent figures, project photographs and certificate metadata: `data/research-media.ts`; project workflows: `data/project-visuals.ts`.
- Citation snapshot and per-paper Scholar links: `data/scholar.ts`. Update its verification date alongside the counts; preserve absent values as `null` rather than zero.

The October 2026 update contains 28 distinct patent applications, 19 verified grants, four software registration certificates, and a dated Google Scholar snapshot (93 citations, h-index 5, i10-index 3). The SCI headline follows the owner's 2026-10-15 research portfolio (17); the itemized list currently has 14 accepted/published journal papers, two conference papers and two manuscripts under review. These counts have different scopes and are not inferred from one another. `docs/source-audit/` records provenance and discrepancies.

The campus photo gallery contains 11 basketball photographs without visible captions, six sport certificates, and a compact relay entry with a coordinator appointment link. The awards gallery contains 25 evidence cards, including the two 2026 national marine-vehicle first-prize certificates. New media provenance is recorded in `docs/source-audit/sports-followup-assets.json`.

Each representative patent includes two or three figures (16 in total); the IMU figure groups were reconciled with the text inside the figures and the published patent descriptions. The grant section is labeled “部分授权证书” / “Selected Grant Certificates”. The marine-vehicle competition photograph links to both first-prize certificates, and the 2026 ZJU Basketball Association Cup result is top eight, confirmed by the owner. These follow-up image sources are recorded in `docs/source-audit/patent-figure-expansion.json`.

Source directories on OneDrive are read-only inputs. Only selected public image derivatives are copied into the website; student numbers and coordinator-roster telephone numbers are masked in those copies. Extracted raw documents stay in ignored `.work/`.

For browser verification, start the local preview using `start-website.cmd`, then run `node tests/browser-smoke.mjs`. A static hosting server can also serve `out/`, but must return `image/webp` for WebP assets so full-size image links open correctly. Set `BASE_URL` for another host or port. This checks desktop/mobile routes, language switching, images, search and runtime errors; screenshots are saved in ignored `tmp/browser-review/`.

The public CV page intentionally provides a privacy-safe academic summary. Private recruitment documents and non-academic personal information are not stored in this repository.

The 2026-11-07 update adds the 2025 CAST doctoral talent program to Projects, with China Instrument and Control Society as the cultivating society and the existing selection-notice image. The homepage news and Projects academic-exchange section cover the Singularity Science Conference (Mengxi), 22–26 October 2026 in Hangzhou, with two photographs and an expandable poster plus its PDF. The conference handbook is a read-only source and is not published; provenance is recorded in `docs/source-audit/2026-11-07-program-and-mengxi.json`.

This update also adds owner-supplied progress for five invention patent applications and seven software copyright applications (including the personal DayLog application) dated September–November 2026, keeping the supplied “submitted” / “submitted for review” states separate from 19 verified grants and four software registrations. Pending papers now appear before published work: the Fundamental Research IMU paper is marked first author and round 1 under review; TACT in IEEE Robotics and Automation Letters is marked third author and round 2 under review; the flexible MEMS array–sediment coupling paper in Ocean Engineering is marked contributing author and round 1 under review. TrunQ is listed as an ICRA 2027 conference submission under review with a contributing-author role; the conference year was confirmed by the owner, while its review round remains unspecified. The existing soft-mounted IMU manuscript remains under review without an inferred round. Full author lists and DOIs were not supplied for the three new manuscripts, so those fields remain absent.

The public site is hosted in the Cloudflare Worker `billowing-firefly-2621`, with both `qixiaozhou.com` and `www.qixiaozhou.com` bound. To update manually, build with `npm run build`, package the contents of `out/` (with `index.html` at the ZIP root), and upload the new bundle through **New deployment** in this existing Worker. Building does not automatically refresh ZIP files. Custom domains do not need to be bound again.
