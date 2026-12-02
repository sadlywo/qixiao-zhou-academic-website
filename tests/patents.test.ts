import { describe, expect, it } from "vitest";

import { patentSummary, patents, softwareCopyrights } from "@/data/patents";
import { filterPatentInventory, patentInventory, patentInventorySummary } from "@/data/patent-inventory";

describe("patent data", () => {
  it("uses verified grant publications for the four confirmed representative grants", () => {
    expect(patents).toHaveLength(6);
    expect(patents.map((patent) => patent.publicationNumber)).toEqual([
      "CN122329368B",
      "CN122015832B",
      "CN119642774B",
      "CN118484620A",
      "CN117648639A",
      "CN116698300B"
    ]);
  });

  it("separates verified grants from conflicting status evidence", () => {
    expect(patents.filter((patent) => patent.statusKey === "granted")).toHaveLength(4);
    expect(patents.filter((patent) => patent.statusKey === "unknown")).toHaveLength(2);
    expect(patentSummary.granted).toBe(19);
    expect(patentSummary.asOf).toBe("2026-10-18");
    expect(patentSummary.publishedScope).toContain("Historical");
  });

  it("provides bilingual public content for every record", () => {
    for (const patent of patents) {
      expect(patent.title.zh.length).toBeGreaterThan(8);
      expect(patent.title.en.length).toBeGreaterThan(8);
      expect(patent.summary.zh.length).toBeGreaterThan(30);
      expect(patent.summary.en.length).toBeGreaterThan(30);
      expect(patent.inventors.zh).toContain("周琦骁");
      expect(patent.keywords.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("lists the four registered software copyrights by name", () => {
    expect(softwareCopyrights.map((item) => item.title.zh)).toEqual([
      "基于 MEMS 传感阵列的节点角度/位移实时多功能分析软件",
      "基于 MEMS 传感阵列节点位移的多方法预测分析软件",
      "基于 MEMS 传感阵列的缺失数据生成与插补软件",
      "基于传感阵列的潮滩浅地层形变分析可视化软件"
    ]);

    for (const item of softwareCopyrights) {
      expect(item.title.en.length).toBeGreaterThan(12);
      expect(item.authors.zh).toContain("周琦骁");
      expect(item.status).toEqual({ zh: "授权", en: "Registered" });
    }
  });
});

describe("complete patent inventory", () => {
  it("deduplicates application and grant publications by application number", () => {
    expect(patentInventory).toHaveLength(28);
    expect(new Set(patentInventory.map((record) => record.applicationNumber)).size).toBe(28);
    expect(patentInventorySummary).toMatchObject({ granted: 19, published: 6, unknown: 2, rejected: 1 });
    for (const record of patentInventory) {
      expect(record.applicationNumber).toMatch(/^\d{12}\.[\dX]$/);
      expect(record.publicationNumber).toMatch(/^CN\d+A$/);
      expect(record.sourceUrl).toMatch(/^https:\/\/patents\.google\.com\/patent\/CN\d+[AB]\/zh$/);
      expect(record.inventors[record.inventorRank - 1]).toBe("周琦骁");
      expect(record.filingDate <= record.publicationDate).toBe(true);
      if (record.statusKey === "granted") {
        expect(record.grantNumber).toBe(record.publicationNumber.replace(/A$/, "B"));
        expect(record.grantDate).toBeTruthy();
        expect(record.publicationDate <= record.grantDate!).toBe(true);
      } else {
        expect(record.grantNumber).toBeUndefined();
        expect(record.grantDate).toBeUndefined();
      }
    }
  });

  it("distinguishes filing, publication, and grant dates for the newly granted IMU patent", () => {
    expect(patentInventory.find((record) => record.applicationNumber === "202610787089.3")).toMatchObject({
      filingDate: "2026-06-03",
      publicationDate: "2026-07-03",
      grantDate: "2026-09-04",
      grantNumber: "CN122329368B"
    });
    expect(patentInventory.find((record) => record.publicationNumber === "CN115326032A")).toMatchObject({
      statusKey: "rejected",
      statusNote: { zh: expect.stringContaining("2026-07-21") }
    });
  });

  it("searches both publication versions without creating duplicate results", () => {
    expect(filterPatentInventory("  cn122329368b ")).toHaveLength(1);
    expect(filterPatentInventory("CN122329368A")).toHaveLength(1);
    expect(filterPatentInventory("202610787089.3", "granted")).toHaveLength(1);
    expect(filterPatentInventory("202610787089.3", "rejected")).toHaveLength(0);
    expect(filterPatentInventory("does-not-exist")).toHaveLength(0);
    expect(filterPatentInventory("软附着")[0].title.en).toContain("Soft-Mounted");
    expect(filterPatentInventory("inertial measurement unit")).toHaveLength(2);
  });
});
