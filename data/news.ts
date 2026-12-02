import type { LocalizedString } from "./types";
import { ipSubmissions, submissionStatusLabels } from "./ip-submissions";

type NewsItem = { date: string; label: string; category: LocalizedString; text: LocalizedString; href: string };

const submissionDates = new Set(ipSubmissions.flatMap((item) => item.date ? [item.date] : []));
const submissionNews: NewsItem[] = [...submissionDates].map((date) => {
  const items = ipSubmissions.filter((item) => item.date === date);
  const isPatent = items[0].kind === "patent";
  return {
    date, label: date.replaceAll("-", "."),
    category: isPatent ? { zh: "专利申请", en: "Patent Application" } : { zh: "软著申请", en: "Software Copyright Application" },
    text: {
      zh: items.map((item) => `“${item.title.zh}”${isPatent ? "发明专利" : item.ownership === "personal" ? "个人软件著作权" : "软件著作权"}${submissionStatusLabels[item.status].zh}`).join("；") + "。",
      en: items.map((item) => `${item.title.en}${item.ownership === "personal" ? " (personal software copyright)" : ""} — ${submissionStatusLabels[item.status].en.toLowerCase()}`).join("; ") + "."
    },
    href: `/patents#${items.length === 1 ? items[0].id : `${items[0].kind}-submissions`}`
  };
});

export const news: NewsItem[] = [
  // These three entries use the website update date, not inferred event dates.
  {
    date: "2026-12-02", label: "2026.12.02",
    category: { zh: "论文接收", en: "Paper Acceptance" },
    text: {
      zh: "IEEE Robotics and Automation Letters（RA-L）已接收论文《TACT: Top-Contact Admittance-Guided Compliance Training for Proprioceptive Crawl-Space Traversal》，本人为第三作者。",
      en: "IEEE Robotics and Automation Letters (RA-L) accepted TACT: Top-Contact Admittance-Guided Compliance Training for Proprioceptive Crawl-Space Traversal (third author)."
    },
    href: "/publications#zhou-2026-tact-crawl-space-traversal"
  },
  {
    date: "2026-12-02", label: "2026.12.02",
    category: { zh: "会议论文投稿", en: "Conference Submission" },
    text: {
      zh: "向 OCEANS 投稿论文《Paired Fin-Surface Pressure Patterns for Short-Window Motion and Inflow Estimation》，目前审稿中（Under Review）。",
      en: "Submitted Paired Fin-Surface Pressure Patterns for Short-Window Motion and Inflow Estimation to OCEANS. The paper is under review."
    },
    href: "/publications#zhou-paired-fin-surface-pressure"
  },
  {
    date: "2026-12-02", label: "2026.12.02",
    category: { zh: "专利申请", en: "Patent Applications" },
    text: {
      zh: "两项发明专利已提交申请：“一种时间增强二阶路径签名的惯性预测方法及系统”和“一种连续体三维形态估计的自漂移校准方法及系统”。",
      en: "Submitted two invention patent applications: an inertial prediction method and system using time-augmented second-order path signatures, and a self-drift calibration method and system for three-dimensional shape estimation of a continuum."
    },
    href: "/patents#patent-submissions"
  },
  ...submissionNews,
  {
    date: "2026-10-26", label: "2026.10.22—26",
    category: { zh: "学术交流", en: "Academic Exchange" },
    text: {
      zh: "参加在杭州举行的奇点科学会议（梦溪），围绕具身智能开展交流，展示“感知不可靠时，机器人如何可靠行动与协作”的问题卡与海报。",
      en: "Attended the Singularity Science Conference (Mengxi) in Hangzhou on 22–26 October, discussing embodied intelligence and presenting a question card and poster on reliable robot action and collaboration under unreliable perception."
    },
    href: "/projects#singularity-mengxi-2026"
  },
  {
    date: "2026-10-18", label: "2026.10.18",
    category: { zh: "主页更新", en: "Website" },
    text: { zh: "更新科研成果与校园经历：补充荣誉与专利证书、ICGH10 国际交流、体育照片、志愿服务与教学经历。", en: "Updated research and campus portfolio with award and patent certificates, ICGH10 participation, sport photographs, volunteering and teaching." },
    href: "/campus"
  },
  {
    date: "2026-09-04", label: "2026.09.04",
    category: { zh: "专利授权", en: "Patent" },
    text: { zh: "“一种软附着惯性测量单元伪影补偿方法及装置”获发明专利授权，继续推进复杂运动条件下的可靠惯性感知。", en: "The invention on artifact compensation for soft-mounted IMUs was granted, supporting reliable inertial sensing under complex motion." },
    href: "/patents#soft-mounted-imu-artifact-compensation"
  },
  {
    date: "2026-08-11", label: "2026.08.11",
    category: { zh: "专利授权", en: "Patent" },
    text: { zh: "“一种惯性测量单元的缺失数据插补方法及装置”获发明专利授权。", en: "The invention on missing-data imputation for inertial measurement units was granted." },
    href: "/patents#imu-missing-data-imputation"
  },
  {
    date: "2026", label: "2026",
    category: { zh: "人才培养", en: "Recognition" },
    text: { zh: "入选浙江大学博士研究生求是新星培养计划。", en: "Selected for Zhejiang University's Qiushi Rising Star Ph.D. Training Program." },
    href: "/awards"
  }
].sort((a, b) => b.date.localeCompare(a.date));
