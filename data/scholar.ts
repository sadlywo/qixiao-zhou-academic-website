/** Public Google Scholar profile, verified on 2026-10-18. See docs/source-audit/scholar.md. */
export const scholarSnapshot = {
  profileUrl: "https://scholar.google.com/citations?hl=en&user=YKN1T_cAAAAJ",
  checkedAt: "2026-10-18",
  totalCitations: 93,
  hIndex: 5,
  i10Index: 3,
  indexedPublications: 16,
  citationsByYear: [
    { year: 2023, count: 2 },
    { year: 2024, count: 12 },
    { year: 2025, count: 46 },
    { year: 2026, count: 32 }
  ]
} as const;

export type ScholarCitation = {
  count: number | null;
  detailUrl: string;
  citingUrl?: string;
};

function citation(count: number | null, citationId: string, citingId?: string): ScholarCitation {
  return {
    count,
    detailUrl: `https://scholar.google.com/citations?view_op=view_citation&hl=en&user=YKN1T_cAAAAJ&citation_for_view=YKN1T_cAAAAJ:${citationId}`,
    citingUrl: citingId ? `https://scholar.google.com/scholar?oi=bibs&hl=en&cites=${citingId}` : undefined
  };
}

// A null count preserves a blank Scholar cell; it must not be presented as zero.
export const citationsByPublicationId: Record<string, ScholarCitation> = {
  "zhou-2026-imu-benchmark": citation(1, "LkGwnXOMwfcC", "4574116644800518323"),
  "zhou-2025-mems-error-compensation": citation(5, "eQOLeE2rZwMC", "17039664707451676618"),
  "ge-2025-intertidal-clustering": citation(5, "Tyk-4Ss8FVUC", "13430260566942538640"),
  "ren-2025-sea-level-tft": citation(null, "u5HHmVD_uO8C"),
  "ge-2025-seabed-imputation": citation(4, "IjCSPb-OGe4C", "10636556502459969649"),
  "zhou-2024-tidal-flat-prediction": citation(21, "UeHWp8X0CEIC", "9851962630728422156"),
  "ge-2024-intertidal-sensor-array": citation(2, "W7OEmFMy1HYC", "14689783705885095389"),
  "ge-2024-cold-seeps-mems": citation(4, "zYLM7Y9cAGgC", "10977014099258871885"),
  "guo-2024-submarine-pipeline-seal": citation(17, "WF5omc3nYNoC", "17582156618879139570"),
  "ai-2024-fbg-dock-foundations": citation(null, "9yKSN-GCB0IC"),
  "lin-2023-air-habitat": citation(2, "YsMSGLbcyi4C", "16806576032328804778"),
  "zhou-2023-isobaric-sediment-transfer": citation(2, "2osOgNQ5qMEC", "8043883721498104753"),
  "peng-2023-hydraulic-manipulator": citation(2, "u-x6o8ySG0sC", "4535758188926750744"),
  "guo-2022-pressure-retaining-transfer": citation(2, "d1gkVwhDpl0C", "4569313158110523171"),
  "wang-2022-isobaric-macro-organisms": citation(9, "qjMakFHDy7sC", "9008552401582039308"),
  "ge-2022-mems-sensor-network": citation(17, "Y0pCki6q_DkC", "14670810955863837328")
};

export function lookupByPublicationId(publicationId: string): ScholarCitation | undefined {
  return citationsByPublicationId[publicationId];
}

export function getScholarSearchUrl(title: string) {
  return `https://scholar.google.com/scholar?hl=en&q=${encodeURIComponent(`"${title}"`)}`;
}
