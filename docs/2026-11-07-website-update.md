# Website update — 2026-11-07

## Content

- Added the 2025 CAST doctoral sponsorship program to Projects, identifying China Instrument and Control Society as the cultivating society and reusing the selection notice.
- Added the Singularity Science Conference (Mengxi), Hangzhou, 22–26 October 2026: homepage news, academic-exchange entry, two photographs, expandable poster image and PDF.
- Added five owner-reported invention patent submissions and seven software copyright submissions (including the personal DayLog application) from September–November 2026. Titles and dates follow the owner, including the supplied wording “表面样貌”. Submission states remain distinct from grants and registrations.
- Added an Under Review section before published papers, also shown on the homepage. Updated Fundamental Research to round 1 / first author; added TACT in RA-L, round 2 / third author; added the MEMS-array/sediment coupling paper in Ocean Engineering, round 1 / contributing author; added TrunQ at ICRA 2027, under review / contributing author. The owner confirmed ICRA 2027; the review round remains unspecified. The existing soft-mounted IMU manuscript is preserved.
- Preserved 19 verified patent grants, four registered software copyrights, the dated 28-record patent inventory and the historical Scholar snapshot.

## Verification

- ESLint: passed with zero warnings.
- Vitest: 24 tests passed in four files.
- Production build, type checks and static export: passed.
- Browser smoke: eight desktop and eight mobile routes passed, including images, overflow, locale switching, existing search/filter interactions, all twelve application-progress records and manuscript review/author labels.
- Poster disclosure, PDF MIME type and bilingual project content checked.
- New meeting-photo and manuscript sections visually inspected; photographs decoded before screenshot capture.
- Export audit: local asset/page links and homepage anchors resolve; poster begins with the PDF signature.
- ZIP: 144 files, root index.html, archive CRC verified, every bundled file matches out/, per-file sizes below 25 MiB.

## Delivery

qixiaozhou-site-2026-11-07-v2.zip; qixiaozhou-site-latest.zip refreshed to the same archive. The earlier qixiaozhou-site-2026-11-07.zip is retained as the previous package. No Cloudflare deployment or Git push performed. Upload through New deployment in the existing Worker billowing-firefly-2621. Both custom domains are already bound.

All supplied OneDrive inputs were read only. The conference handbook is not included in the public website. Provenance: docs/source-audit/2026-11-07-program-and-mengxi.json.
