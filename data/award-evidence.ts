import type { EvidenceImage } from "@/components/EvidenceFigure";
import type { LocalizedString } from "@/data/types";
import { portfolioEvidence } from "@/data/portfolio-evidence";
import { campusPhotos } from "@/data/campus";

const certificates: Array<[string, string]> = [
  ["qiushi-rising-star", "award-qiushi"],
  ["national-ocean-vehicle-first-prize", "award-marine-vehicle-c1"],
  ["national-ocean-vehicle-first-prize", "award-marine-vehicle-c2"],
  ["hengtong-ocean-scholarship", "award-hengtong"],
  ["graduate-national-scholarship", "award-national-scholarship"],
  ["geneva-silver-medal", "award-geneva"],
  ["zju-dandelion-innovation-awards", "award-dandelion-silver"],
  ["zju-dandelion-innovation-awards", "award-dandelion-bronze"],
  ["challenge-cup-18-bronze", "award-challenge-cup-18"],
  ["yazhou-bay-third-prize", "award-yazhou-third-a"],
  ["yazhou-bay-third-prize", "award-yazhou-third-b"],
  ["ocean-knowledge-9-silver", "award-ocean-knowledge-9"],
  ["energy-innovation-second", "award-energy-innovation"],
  ["outstanding-graduate-honors", "award-outstanding-graduate"],
  ["outstanding-graduate-honors", "award-five-good"],
  ["outstanding-league-member", "award-league-member"],
  ["yuquan-dorm-cup-champion", "award-yuquan-dorm-cup"],
  ["welcome-cup-11-runner-up", "award-welcome-cup-11"],
  ["welcome-cup-champions", "award-welcome-cup"],
  ["basketball-skills-third", "award-basketball-skills"],
  ["youth-run-third", "award-youth-run"],
  ["badminton-third", "award-badminton"]
];

export const awardEvidence: Array<{ awardId: string; kind: LocalizedString; image: EvidenceImage }> = [
  ...certificates.map(([awardId, key]) => ({ awardId, kind: { zh: "荣誉证书", en: "Certificate" }, image: portfolioEvidence[key] })),
  { awardId: "outstanding-graduate-student-leader", kind: { zh: "荣誉证书", en: "Certificate" }, image: campusPhotos.leadershipAward },
  { awardId: "cast-young-elite", kind: { zh: "入选通知", en: "Selection notice" }, image: portfolioEvidence["award-cast-notice"] },
  { awardId: "ocean-knowledge-special-prize", kind: { zh: "获奖项目展示", en: "Winning-project display" }, image: portfolioEvidence["award-ocean-special-poster"] }
];

export const additionalAwardMaterials: Record<string, EvidenceImage[]> = {
  "hengtong-ocean-scholarship": [portfolioEvidence["hengtong-scholarship-notice"]],
  "qiushi-rising-star": [portfolioEvidence["qiushi-certificate-cover"]]
};
