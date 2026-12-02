import type { EvidenceImage } from "@/components/EvidenceFigure";
import { portfolioEvidence } from "./portfolio-evidence";
import type { LocalizedString } from "./types";

export const campusPhotos = {
  basketball: {
    src: "/images/portfolio/basketball-3x3.webp",
    width: 1600, height: 1068,
    alt: { zh: "3v3 篮球比赛团队合影", en: "Team photograph at a 3-on-3 basketball competition" },
    caption: { zh: "3v3 篮球赛场，与队友并肩。", en: "On the 3-on-3 basketball court, alongside teammates." }
  },
  relay: {
    src: "/images/portfolio/relay-race.webp",
    width: 1600, height: 1067,
    alt: { zh: "浙江大学运动会接力比赛现场", en: "Relay race at the Zhejiang University sports meet" },
    caption: { zh: "校运会接力赛现场：速度、配合与团队责任。", en: "University relay race: speed, coordination and shared responsibility." }
  },
  medals: {
    src: "/images/portfolio/relay-medals.webp",
    width: 1600, height: 1067,
    alt: { zh: "海洋学院接力队员佩戴金牌的集体合影", en: "Ocean College relay teammates wearing gold medals" },
    caption: { zh: "校运会 10×50 米接力团体冠军，队员金牌合影。", en: "Gold-medal team photograph after the university 10×50 m relay championship." }
  },
  champions: {
    src: "/images/portfolio/basketball-champions.webp",
    width: 880, height: 503,
    alt: { zh: "海洋学院第九届迎新杯篮球赛获奖合影", en: "Award photograph at the ninth Ocean College Welcome Cup" },
    caption: { zh: "海洋学院第九届“迎新杯”篮球赛。", en: "The ninth Ocean College Welcome Cup basketball tournament." }
  },
  service: {
    src: "/images/portfolio/student-service.webp",
    width: 1600, height: 1200,
    alt: { zh: "研究生党支部活动现场", en: "Graduate student Party branch activity" },
    caption: { zh: "参与党支部组织工作与集体活动。", en: "Contributing to branch organization and collective activities." }
  },
  leadershipAward: {
    src: "/images/portfolio/graduate-leader-certificate.webp",
    width: 489, height: 852,
    alt: { zh: "2022—2023 学年浙江大学优秀研究生干部证书", en: "Zhejiang University Outstanding Graduate Student Leader certificate, 2022–2023" },
    caption: { zh: "2022—2023 学年浙江大学优秀研究生干部。", en: "Outstanding Graduate Student Leader, Zhejiang University, 2022–2023." }
  }
} satisfies Record<string, EvidenceImage>;

export const studentRoles: Array<{ period: LocalizedString; title: LocalizedString; detail: LocalizedString }> = [
  {
    period: { zh: "2022 学年", en: "Academic year 2022" },
    title: { zh: "研究生党支部副书记", en: "Deputy Secretary, Graduate Student Party Branch" },
    detail: { zh: "担任海洋工程与技术研究生第一党支部副书记，协助开展主题党日活动，负责入党积极分子培养发展相关工作。", en: "Served as Deputy Secretary of the first Ocean Engineering and Technology graduate student Party branch, supporting themed activities and prospective-member development." }
  },
  {
    period: { zh: "篮球队与社团", en: "Basketball team and club" },
    // Presidency: 论文专利等信息统计.docx; subsequent roles: presentation slide 22.
    title: { zh: "篮球队社长 / 浙江大学四星级社团负责人", en: "Basketball Club President / ZJU Four-Star Student Club" },
    detail: { zh: "所在社团为浙江大学四星级社团。2022—2023 学年担任海洋学院研究生高水平篮球队社长，2023 学年兼任活动团支部书记，2024 学年担任副社长，参与球队训练、团队建设与赛事组织。", en: "The team is a Zhejiang University Four-Star Student Club. Served as its president in 2022–2023, activity Youth League branch secretary in 2023, and vice president in 2024, contributing to training, team development and competition organization." }
  },
  {
    period: { zh: "2023 年校运会", en: "2023 university sports meet" },
    title: { zh: "10×50 米接力项目学生负责人", en: "Student Coordinator, 10×50 m Relay" },
    detail: { zh: "担任 2023 年校运会海洋学院 10×50 米接力项目学生负责人，参与备赛与组织协调；曾与队友共同获得该项目团体冠军。", en: "Coordinated Ocean College’s 10×50 m relay entry at the 2023 university sports meet. Also earned a team championship in this event." }
  }
];

// Additional service and teaching roles supplied by the portfolio owner on 2026-10-18.
export const undergraduateService = [
  {
    period: { zh: "本科期间", en: "Undergraduate studies" },
    title: { zh: "五星级志愿者 · 志愿服务 250h+", en: "Five-Star Volunteer · 250h+ of service" },
    detail: { zh: "本科期间获评五星级志愿者，累计志愿服务时长超过 250 小时。", en: "Recognized as a Five-Star Volunteer during undergraduate studies, with over 250 hours of volunteer service." }
  },
  {
    period: { zh: "本科期间", en: "Undergraduate studies" },
    title: { zh: "校级十佳社会实践项目负责人", en: "Leader of a University Top Ten Social Practice Project" },
    detail: { zh: "本科期间担任校级十佳社会实践项目负责人，积累项目组织与团队协作经验。", en: "Led a university-recognized Top Ten Social Practice Project during undergraduate studies, developing project organization and teamwork skills." }
  }
];

export const teachingExperience = [
  {
    period: { zh: "研究生期间", en: "Graduate studies" },
    title: { zh: "《海洋调查方法》课程助教", en: "Teaching Assistant, Marine Survey Methods" },
    detail: { zh: "研究生期间担任《海洋调查方法》课程助教，参与课程教学支持工作。", en: "Served as a teaching assistant for Marine Survey Methods during graduate studies, supporting course teaching." }
  }
];

export const sportsHonors: Array<{ result: LocalizedString; event: LocalizedString }> = [
  { result: { zh: "冠军", en: "Champion" }, event: { zh: "浙江大学校运会 10×50 米接力", en: "Zhejiang University 10×50 m relay" } },
  { result: { zh: "亚军", en: "Runner-up" }, event: { zh: "浙江大学“迎亚运·向青春”3v3 篮球赛", en: "Zhejiang University Asian Games-themed 3-on-3 basketball tournament" } },
  { result: { zh: "八强", en: "Top eight" }, event: { zh: "中国移动“动感地带杯”浙江省 3v3 篮球赛", en: "China Mobile M-Zone Cup, Zhejiang 3-on-3 basketball tournament" } },
  { result: { zh: "季军", en: "Third place" }, event: { zh: "舟山市大学生 3v3 篮球赛", en: "Zhoushan university 3-on-3 basketball tournament" } },
  { result: { zh: "冠军", en: "Champion" }, event: { zh: "海洋学院第八届、第九届“迎新杯”篮球赛", en: "Eighth and ninth Ocean College Welcome Cup basketball tournaments" } },
  { result: { zh: "冠军", en: "Champion" }, event: { zh: "海洋学院“海篮争霸”3v3 篮球赛", en: "Ocean College 3-on-3 basketball championship" } },
  { result: {"zh": "八强", "en": "Top eight"}, event: {"zh": "浙江大学 2026 年“篮联杯”篮球赛", "en": "2026 Zhejiang University Basketball Association Cup"} },
  { result: {"zh": "冠军", "en": "Champion"}, event: {"zh": "2025 年第十九届玉泉 URHA“寝室杯”篮球赛男生组", "en": "Men’s division, 19th Yuquan URHA Dormitory Cup, 2025"} },
  { result: {"zh": "亚军", "en": "Runner-up"}, event: {"zh": "2025 年海洋学院第十一届“迎新杯”篮球赛", "en": "11th Ocean College Welcome Cup, 2025"} },
  { result: {"zh": "季军", "en": "Third place"}, event: {"zh": "海洋学院“庆亚运·向青春”三人技巧挑战赛", "en": "Ocean College Asian Games-themed three-person basketball skills challenge"} },
  { result: {"zh": "季军", "en": "Third place"}, event: {"zh": "2023 年海洋学院第九届“羽林争霸”师生羽毛球赛团体", "en": "Team event, ninth Ocean College faculty–student badminton tournament, 2023"} },
  { result: {"zh": "三等奖", "en": "Third prize"}, event: {"zh": "2023 年“五四青年跑”", "en": "May Fourth Youth Run, 2023"} }
];

export const basketballPhotos: EvidenceImage[] = [
  portfolioEvidence["basketball-lanlian-2026"],
  portfolioEvidence["basketball-evening-team"],
  portfolioEvidence["basketball-shot"],
  portfolioEvidence["basketball-drive"],
  campusPhotos.basketball,
  portfolioEvidence["basketball-mzone"],
  portfolioEvidence["basketball-yuquan-awards"],
  campusPhotos.champions,
  portfolioEvidence["basketball-team"],
  portfolioEvidence["basketball-award-team"],
  portfolioEvidence["basketball-hailan"]
];

export const sportsCertificates: EvidenceImage[] = [
  portfolioEvidence["award-yuquan-dorm-cup"],
  portfolioEvidence["award-welcome-cup-11"],
  portfolioEvidence["award-welcome-cup"],
  portfolioEvidence["award-basketball-skills"],
  portfolioEvidence["award-badminton"],
  portfolioEvidence["award-youth-run"]
];
