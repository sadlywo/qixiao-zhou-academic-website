import type { Locale, LocalizedString } from "./types";

export const defaultLocale: Locale = "zh";

export const localeNames: Record<Locale, string> = {
  zh: "中文",
  en: "EN"
};

export const navItems: Array<{ label: LocalizedString; href: string }> = [
  { label: { zh: "首页", en: "home" }, href: "/" },
  { label: { zh: "论文", en: "publications" }, href: "/publications" },
  { label: { zh: "项目", en: "projects" }, href: "/projects" },
  { label: { zh: "专利", en: "patents" }, href: "/patents" },
  { label: { zh: "奖项", en: "awards" }, href: "/awards" },
  { label: { zh: "体育与学生工作", en: "campus" }, href: "/campus" },
  { label: { zh: "简历", en: "CV" }, href: "/cv" },
  { label: { zh: "联系", en: "contact" }, href: "/contact" }
];

export const homeCopy = {
  brand: {
    primary: { zh: "周琦骁", en: "Qixiao Zhou" },
    secondary: { zh: "Qixiao Zhou", en: "周琦骁" }
  },
  hero: {
    name: { zh: "周琦骁", en: "Qixiao Zhou" },
    alternateName: { zh: "Qixiao Zhou", en: "周琦骁" },
    position: {
      zh: "浙江大学海洋技术与工程硕博连读研究生（预计 2027.06 毕业）",
      en: "Integrated M.S.-Ph.D. Student in Ocean Technology and Engineering - Zhejiang University (expected 2027.06)"
    },
    about: {
      zh: "我目前在浙江大学海洋技术与工程专业硕博连读，研究面向机器人、智能装备与海洋工程中的可靠感知问题，连接惯性数据建模、物理信息时序学习、多传感器融合和复杂环境智能监测。",
      en: "Qixiao Zhou is an integrated M.S.-Ph.D. student at Zhejiang University. His research addresses reliable perception for robots, intelligent equipment, and marine engineering by connecting inertial-data modeling, physics-informed temporal learning, multi-sensor fusion, and intelligent monitoring in complex environments."
    },
    tagline: {
      zh: "从传感器与嵌入式采集，到时序模型训练和边缘部署，我关注如何让复杂环境中的感知数据更完整、更可靠、更具物理一致性。",
      en: "From sensing and embedded acquisition to temporal-model training and edge deployment, I study how to make perception data more complete, reliable, and physically consistent."
    },
    focus: {
      zh: "鲁棒本体感知 · 物理信息时序学习 · 多传感器融合 · 智能监测",
      en: "Robust proprioception · Physics-informed temporal learning · Multi-sensor fusion · Intelligent monitoring"
    },
    portraitCaption: { zh: "周琦骁", en: "Qixiao Zhou" },
    links: {
      scholar: { zh: "Google Scholar", en: "Google Scholar" },
      github: { zh: "GitHub", en: "GitHub" },
      email: { zh: "邮箱", en: "Email" }
    },
    actions: {
      publications: { zh: "查看论文", en: "View Publications" },
      projects: { zh: "查看项目", en: "View Projects" },
      patents: { zh: "查看专利", en: "View Patents" },
      awards: { zh: "查看奖项", en: "View Awards" },
      cv: { zh: "查看简历", en: "View CV" },
      contact: { zh: "联系我", en: "Contact" }
    }
  },
  sections: {
    research: {
      title: { zh: "研究方向", en: "Research" },
      description: {
        zh: "研究从可靠惯性感知出发，连接物理信息学习、多传感器系统与复杂环境应用。",
        en: "My work starts from reliable inertial perception and connects physics-informed learning, multi-sensor systems, and complex-environment applications."
      }
    },
    highlights: {
      title: { zh: "研究概览", en: "Highlights" }
    },
    publications: {
      title: { zh: "代表性论文", en: "Selected Publications" },
      description: {
        zh: "以下论文与智能传感、缺失数据填补和海洋监测方向最相关。",
        en: "A short list of publications most closely aligned with intelligent sensing and marine monitoring."
      },
      showAll: { zh: "查看全部", en: "Show all" }
    },
    awards: {
      title: { zh: "荣誉奖励", en: "Awards" },
      description: {
        zh: "科研训练、奖学金、竞赛与创新奖项的简要汇总。",
        en: "A compact overview of research training programs, scholarships, competitions, and innovation awards."
      }
    },
    projects: {
      title: { zh: "项目经历", en: "Projects" },
      description: {
        zh: "围绕海洋监测、传感系统和工程应用的代表性项目。",
        en: "Selected project experience in marine monitoring, sensing systems, and engineering applications."
      },
      more: { zh: "更多项目", en: "More projects" }
    },
    patents: {
      title: { zh: "代表性专利", en: "Representative Patents" },
      description: {
        zh: "围绕惯性感知、时序智能与复杂海洋环境监测形成的代表性发明成果。",
        en: "Representative inventions spanning inertial sensing, temporal intelligence, and monitoring in complex marine environments."
      },
      more: { zh: "查看全部专利", en: "View all patents" }
    },
    contact: {
      title: { zh: "联系", en: "Contact" },
      description: {
        zh: "如果希望开展科研合作或学术交流，欢迎优先通过邮件联系。",
        en: "For research collaboration or academic correspondence, email is the best first contact."
      }
    }
  },
  pages: {
    publications: {
      eyebrow: { zh: "论文", en: "Publications" },
      title: { zh: "研究成果", en: "Research output" },
      description: {
        zh: "论文与在审稿件按年份、类型或研究关键词筛选；逐篇显示 Google Scholar 被引次数与查询入口。",
        en: "Browse publications and manuscripts by year, type or research keyword, with per-paper Google Scholar citation counts and source links."
      }
    },
    projects: {
      eyebrow: { zh: "项目", en: "Projects" },
      title: { zh: "海洋传感与监测项目", en: "Marine sensing and monitoring projects" },
      description: {
        zh: "代表性科研与工程项目及人才培养计划，涵盖海底管线、港池沉积物形变、海底监测和港口装备等方向。",
        en: "Selected research and engineering projects and a doctoral talent development program, spanning submarine pipelines, dock sediment deformation, seabed monitoring, and port equipment."
      }
    },
    patents: {
      eyebrow: { zh: "专利", en: "Patents" },
      title: { zh: "发明专利", en: "Invention patents" },
      description: {
        zh: "围绕惯性感知、地层形变与海洋监测形成的发明成果，展示近期申请进展、代表专利原理图、专利清单与软件著作权证书。",
        en: "Inventions in inertial sensing, strata deformation and marine monitoring, with recent application updates, representative figures, a searchable patent inventory and software registration certificates."
      },
      metrics: {
        granted: { zh: "授权发明专利", en: "Granted invention patents" },
        published: { zh: "公开发明专利", en: "Published patent applications" },
        representative: { zh: "代表性专利", en: "Representative patents" }
      },
      softwareCopyrights: {
        eyebrow: { zh: "软件成果", en: "Software output" },
        title: { zh: "软件著作权", en: "Software copyrights" },
        description: {
          zh: "已授权的 4 项软件著作权，聚焦 MEMS 传感阵列的数据分析、预测、缺失数据插补与形变可视化。",
          en: "Four registered software copyrights covering MEMS sensor-array analysis, prediction, missing-data imputation, and deformation visualization."
        }
      }
    },
    awards: {
      eyebrow: { zh: "奖项", en: "Awards" },
      title: { zh: "荣誉奖励", en: "Awards" },
      description: {
        zh: "基于简历整理的科研训练、奖学金、竞赛与创新奖项。",
        en: "Research training programs, scholarships, competitions, and innovation awards collected from the academic CV."
      }
    },
    contact: {
      eyebrow: { zh: "联系", en: "Contact" },
      title: { zh: "保持联系", en: "Get in touch" },
      description: {
        zh: "如需学术交流、科研合作或了解研究成果，邮件是最可靠的联系方式。",
        en: "For academic correspondence, collaboration, or questions about research outputs, email is the most reliable contact channel."
      },
      emailNote: {
        zh: "来信时欢迎附上简洁主题和相关背景，便于更快回复科研相关问题。",
        en: "Please include a concise subject line and relevant context for research-related messages."
      }
    },
    cv: {
      eyebrow: { zh: "简历", en: "CV" },
      title: { zh: "学术简历", en: "Academic CV" },
      description: {
        zh: "隐私友好的学术履历摘要，涵盖教育经历、研究方向、技术能力与代表性成果。",
        en: "A privacy-safe academic summary covering education, research themes, technical capabilities, and representative outputs."
      },
      education: { zh: "教育经历", en: "Education" },
      interests: { zh: "研究兴趣", en: "Research Interests" },
      skills: { zh: "技术能力", en: "Technical Capabilities" },
      publications: { zh: "科研成果概览", en: "Research Output Summary" },
      awards: { zh: "荣誉奖励", en: "Awards" },
      contactNote: {
        zh: "如需完整的脱敏学术简历，请通过邮件联系。招聘用途的私密简历不会在本站公开。",
        en: "Please contact me by email for a complete sanitized academic CV. The private recruitment resume is not published on this site."
      }
    }
  },
  publicationExplorer: {
    aria: { zh: "论文筛选和结果", en: "Publication filters and results" },
    keyword: { zh: "关键词", en: "Keyword" },
    placeholder: { zh: "搜索标题、期刊或标签", en: "Search titles, venues, tags" },
    year: { zh: "年份", en: "Year" },
    allYears: { zh: "全部年份", en: "All years" },
    type: { zh: "类型", en: "Type" },
    allTypes: { zh: "全部类型", en: "All types" },
    reset: { zh: "重置", en: "Reset" },
    sorted: { zh: "缩略图优先，按年份倒序", en: "Thumbnails first, newest first" },
    countSingular: { zh: "篇论文", en: "publication" },
    countPlural: { zh: "篇论文", en: "publications" }
  },
  labels: {
    role: { zh: "角色", en: "Role" },
    funding: { zh: "资助 / 来源", en: "Funding / Source" },
    patentNumber: { zh: "公开（公告）号", en: "Publication number" },
    inventors: { zh: "发明人", en: "Inventors" },
    status: { zh: "状态", en: "Status" },
    publicationTypes: {
      "Journal Article": { zh: "期刊论文", en: "Journal Article" },
      "Conference Paper": { zh: "会议论文", en: "Conference Paper" }
    }
  },
  footer: {
    description: { zh: "学术主页", en: "Academic portfolio" },
    separator: { zh: "·", en: "·" }
  }
} as const;

export function isLocale(value: string | null): value is Locale {
  return value === "zh" || value === "en";
}
