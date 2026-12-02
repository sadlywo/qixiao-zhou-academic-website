import { describe, expect, it } from "vitest";

import { education, publicationSummary, skillGroups } from "@/data/cv";
import { awards } from "@/data/awards";
import { contactLinks } from "@/data/profile";
import { projects } from "@/data/projects";
import { researchInterests } from "@/data/research";

describe("updated public resume content", () => {
  it("uses the current integrated graduate program", () => {
    expect(education).toHaveLength(2);
    expect(education[0].period.zh).toContain("2022.09");
    expect(education[0].period.zh).toContain("2027.06");
    expect(education[0].degree.en).toContain("Integrated M.S.-Ph.D.");
  });

  it("covers the four research themes and engineering stack", () => {
    expect(researchInterests).toHaveLength(4);
    expect(researchInterests.map((item) => item.title.zh)).toEqual([
      "鲁棒本体感知与惯性数据建模",
      "物理信息时序学习",
      "多传感器融合与时空建模",
      "复杂环境智能监测"
    ]);
    expect(skillGroups.map((group) => group.title.en)).toEqual([
      "Programming and AI",
      "Embedded Systems and Robotics",
      "Edge AI Deployment",
      "Design and Simulation",
      "AI Development Tools"
    ]);
  });

  it("contains six research projects, the doctoral program and current output totals", () => {
    expect(projects).toHaveLength(7);
    expect(projects.at(-1)?.id).toBe("underwater-hydraulic-manipulator-control");
    expect(publicationSummary.map((item) => item.zh)).toContain("授权发明专利 19 项");
    expect(publicationSummary.map((item) => item.zh)).toContain("授权软件著作权 4 项");
  });

  it("does not expose a private resume download", () => {
    expect(contactLinks.map((link) => link.label)).not.toContain("Download CV");
  });

  it("includes the major innovation awards added in the current resume", () => {
    expect(awards.some((award) => award.id === "national-ocean-vehicle-first-prize")).toBe(true);
    expect(awards.some((award) => award.id === "zju-dandelion-innovation-awards")).toBe(true);
  });
});
