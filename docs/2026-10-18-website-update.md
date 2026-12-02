# Website update validation — 2026-10-18

The update includes a bilingual campus page and homepage preview, dated news, six project workflows, six representative patent figures, a searchable inventory of 28 distinct patent applications, four software certificate images and dated Google Scholar metrics with per-paper links.

Verification:
- ESLint passed with zero warnings.
- Vitest: 24 tests passed across four files.
- Next.js production build and static export passed.
- Browser smoke: all eight routes passed at desktop and mobile sizes. Images loaded, no horizontal overflow, no browser runtime errors, language switching and publication filtering passed.
- Patent filtering passed for 28 total records, 19 granted, exact application/grant numbers, two uncertain-status records, one rejected record, no results and reset.
- All 28 patent inventory source links returned HTTP 200 during audit. One unavailable B-publication page is linked to its available A-publication text while retaining the grant number and certificate evidence.
- All 27 images referenced by the static HTML exist in the export. Gallery photographs use object-contain so team members at the edges are preserved.

Source limits:
- Patentstar redirects to sign-in. The inventory was reconciled from Google Patents and supplied grant certificates.
- Two records have conflicting grant-status evidence and are explicitly labelled as requiring verification.
- The headline of 17 SCI papers is attributed to the 2026-10-15 research portfolio; it is not inferred from the itemized publication list. The list currently contains 14 accepted/published journal papers, two conference papers and two manuscripts under review.
- Scholar data was checked on 2026-10-18: 93 citations, h-index 5, i10-index 3. Blank source citation counts remain unavailable. The source annual chart sums to 92; the source cumulative figure is 93, and neither has been altered to force agreement.

Both OneDrive source directories and the supplied PPT were read only. The public leadership-certificate derivative masks the student number; raw source extraction is excluded from Git and the website export.

The static website is exported to out/ and packaged as qixiaozhou-site-2026-10-18.zip. No deployment or Git push was performed.
