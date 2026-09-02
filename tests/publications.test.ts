import { describe, expect, it } from "vitest";

import { publications } from "@/data/publications";
import {
  filterPublications,
  getPublicationTags,
  getPublicationTypes,
  getPublicationYears,
  getSelectedPublications,
  sortPublications
} from "@/lib/publications";

describe("publication helpers", () => {
  it("returns exactly six selected publications sorted by descending year", () => {
    const selected = getSelectedPublications(publications, 6);

    expect(selected).toHaveLength(6);
    expect(selected.map((item) => item.year)).toEqual([2026, 2026, 2025, 2025, 2024, 2023]);
    expect(selected[0].title).toContain("Benchmarking Data-Driven Imputation Methods");
    expect(selected.at(-1)?.title).toContain("Research on the Isobaric Transfer Method");
  });

  it("places publications with abstract thumbnails before text-only entries", () => {
    const sorted = sortPublications(publications);
    const firstTextOnlyIndex = sorted.findIndex((item) => !item.abstractImage);

    expect(firstTextOnlyIndex).toBeGreaterThan(0);
    expect(sorted.slice(0, firstTextOnlyIndex).every((item) => item.abstractImage)).toBe(true);
    expect(sorted.slice(firstTextOnlyIndex).some((item) => item.abstractImage)).toBe(false);
    expect(sorted.slice(0, 6).map((item) => item.id)).toEqual([
      "zhou-2026-imu-benchmark",
      "zhou-2026-physics-informed-gated-hybrid",
      "ge-2025-intertidal-clustering",
      "ge-2025-seabed-imputation",
      "zhou-2024-tidal-flat-prediction",
      "zhou-2023-isobaric-sediment-transfer"
    ]);
  });

  it("adds DOI links and abstract images to selected publications", () => {
    const selected = getSelectedPublications(publications, 6);
    const byId = Object.fromEntries(selected.map((item) => [item.id, item]));

    expect(byId["zhou-2026-imu-benchmark"].links.doi).toBe("https://doi.org/10.1109/JSEN.2026.3673176");
    expect(byId["zhou-2026-imu-benchmark"].abstractImage?.src).toBe(
      "/images/publications/abstract-missing-imputation-benchmarking.jpg"
    );
    expect(byId["zhou-2026-physics-informed-gated-hybrid"].links.doi).toBe("#");
    expect(byId["zhou-2026-physics-informed-gated-hybrid"].abstractImage?.src).toBe(
      "/images/publications/abstract-lnn-imputation.png"
    );
    expect(byId["ge-2025-intertidal-clustering"].links.doi).toBe("https://doi.org/10.1109/TIM.2025.3597675");
    expect(byId["ge-2025-seabed-imputation"].links.doi).toBe("https://doi.org/10.1109/JSEN.2024.3462458");
    expect(byId["zhou-2024-tidal-flat-prediction"].links.doi).toBe("https://doi.org/10.1109/TIM.2024.3413180");
    expect(byId["zhou-2023-isobaric-sediment-transfer"].abstractImage?.src).toBe(
      "/images/publications/abstract-pressure-compensation.jpg"
    );
  });

  it("filters publications by year, type, and keyword text", () => {
    const result = filterPublications(publications, {
      year: "2025",
      type: "Journal Article",
      keyword: "sea level"
    });

    expect(result).toHaveLength(1);
    expect(result[0].title).toContain("Sea Level Prediction");
  });

  it("derives sorted filter options from publication data", () => {
    expect(getPublicationYears(publications).slice(0, 3)).toEqual([2026, 2025, 2024]);
    expect(getPublicationTypes(publications)).toEqual(["Conference Paper", "Journal Article"]);
    expect(getPublicationTags(publications)).toContain("IMU/MEMS");
  });

  it("includes the current compensation manuscripts once without a duplicate hydraulic paper", () => {
    expect(publications.filter((item) => item.id === "zhou-2025-mems-error-compensation")).toHaveLength(1);
    expect(
      publications.filter((item) => item.id === "zhou-2026-soft-mounted-imu-artifact-compensation")
    ).toHaveLength(1);
    expect(
      publications.filter((item) => item.id.startsWith("peng-2023-hydraulic-manipulator"))
    ).toHaveLength(1);
  });
});
