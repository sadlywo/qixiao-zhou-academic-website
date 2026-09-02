import { describe, expect, it } from "vitest";

import { patentSummary, patents, softwareCopyrights } from "@/data/patents";

describe("patent data", () => {
  it("contains the six representative patents in reverse chronological order", () => {
    expect(patents).toHaveLength(6);
    expect(patents.map((patent) => patent.publicationNumber)).toEqual([
      "CN122329368A",
      "CN122015832A",
      "CN119642774A",
      "CN118484620A",
      "CN117648639A",
      "CN116698300A"
    ]);
  });

  it("matches the current resume status summary", () => {
    expect(patents.filter((patent) => patent.status.en === "Granted")).toHaveLength(3);
    expect(patents.filter((patent) => patent.status.en === "Published application")).toHaveLength(3);
    expect(patentSummary).toEqual({ granted: 17, published: 10, representative: 6 });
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
