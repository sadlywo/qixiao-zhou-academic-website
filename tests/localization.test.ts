import { describe, expect, it } from "vitest";

import { awards } from "@/data/awards";
import { defaultLocale, homeCopy, navItems } from "@/data/home-copy";
import { contactLinks, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { metrics, researchInterests } from "@/data/research";

describe("homepage localization", () => {
  it("defaults the interface to Chinese while keeping English as an available locale", () => {
    expect(defaultLocale).toBe("zh");
    expect(homeCopy.hero.position.zh).toContain("硕博连读");
    expect(homeCopy.hero.position.en).toContain("Integrated M.S.-Ph.D. Student");
  });

  it("provides Chinese-first navigation and homepage interface copy", () => {
    expect(navItems.map((item) => item.label.zh)).toEqual([
      "首页",
      "论文",
      "项目",
      "专利",
      "奖项",
      "体育与学生工作",
      "简历",
      "联系"
    ]);
    expect(homeCopy.sections.publications.title.zh).toBe("代表性论文");
    expect(homeCopy.sections.publications.showAll.zh).toBe("查看全部");
    expect(homeCopy.sections.patents.more.zh).toBe("查看全部专利");
  });

  it("localizes research summaries and metrics without touching publication titles", () => {
    expect(researchInterests[0].title.en).toBe("Robust Proprioception and Inertial Data Modeling");
    expect(researchInterests[0].title.zh).toBe("鲁棒本体感知与惯性数据建模");
    expect(metrics[0].label.zh).toBe("SCI 论文");
    expect(metrics[0].label.en).toBe("SCI Papers");
  });

  it("includes localized copy for secondary pages and publication filters", () => {
    expect(homeCopy.pages.publications.title.zh).toBe("研究成果");
    expect(homeCopy.pages.projects.title.en).toBe("Marine sensing and monitoring projects");
    expect(homeCopy.pages.patents.title.zh).toBe("发明专利");
    expect(homeCopy.pages.patents.title.en).toBe("Invention patents");
    expect(homeCopy.pages.awards.title.zh).toBe("荣誉奖励");
    expect(homeCopy.pages.cv.contactNote.zh).toContain("邮件");
    expect(homeCopy.pages.cv.contactNote.en).toContain("email");
    expect(homeCopy.publicationExplorer.placeholder.zh).toBe("搜索标题、期刊或标签");
    expect(homeCopy.publicationExplorer.allTypes.en).toBe("All types");
  });

  it("localizes project and award data using the Chinese CV wording", () => {
    expect(projects).toHaveLength(7);
    expect(projects.slice(0, 2).map((project) => project.role.zh)).toEqual([
      "第一学生负责人",
      "第一学生负责人"
    ]);
    expect(projects[0].title.zh).toBe("码头淤泥区地层形变监测及预测技术研究");
    expect(projects[1].title.zh).toBe("海底管道健康状况实时监测方法研究");
    expect(projects.filter((project) => project.id !== "cast-doctoral-sponsorship").slice(2).map((project) => project.role.zh)).toEqual([
      "参与",
      "参与",
      "参与",
      "参与"
    ]);
    expect(projects.find((project) => project.id === "dock-sediment-deformation")?.source.zh).toBe(
      "浙江省一般科研项目，Y202353199"
    );

    expect(awards[0].title.zh).toBe("入选 2026 年浙江大学博士研究生求是新星培养计划");
    expect(awards[1].title.zh).toContain("中国科协青年科技人才培育工程博士生专项计划");
    expect(awards.some((award) => award.title.zh === "第四十九届日内瓦国际发明展银奖")).toBe(true);
    expect(awards.some((award) => award.title.zh === "第十一届全国大学生数学竞赛一等奖")).toBe(true);
  });

  it("uses the public GitHub profile URL for GitHub links", () => {
    expect(profile.githubUrl).toBe("https://github.com/sadlywo");
    expect(contactLinks.find((link) => link.label === "GitHub")?.href).toBe("https://github.com/sadlywo");
  });
});
