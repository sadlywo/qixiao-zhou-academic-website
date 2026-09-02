import type { ContactLink } from "./types";

export const profile = {
  name: "Qixiao Zhou",
  chineseName: "周琦骁",
  affiliation: "Zhejiang University",
  position: "Integrated M.S.-Ph.D. Student in Ocean Technology and Engineering",
  researchDirection: "Intelligent Sensing and Temporal Learning",
  email: "qixiao_zhou@zju.edu.cn",
  copyrightYear: 2026,
  siteUrl: "https://qixiao-zhou.github.io",
  googleScholarUrl: "https://scholar.google.com/citations?hl=en&user=YKN1T_cAAAAJ",
  orcidUrl: "https://orcid.org/0000-0000-0000-0000",
  githubUrl: "https://github.com/sadlywo",
  tagline:
    "I study robust proprioception, physics-informed temporal learning, multi-sensor fusion, and intelligent monitoring in complex environments.",
  about:
    "Qixiao Zhou is an integrated M.S.-Ph.D. student at Zhejiang University. His research connects inertial sensing, temporal intelligence, multi-sensor systems, and marine engineering applications."
} as const;

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    kind: "email"
  },
  {
    label: "Google Scholar",
    href: profile.googleScholarUrl,
    kind: "external"
  },
  {
    label: "ORCID",
    href: profile.orcidUrl,
    kind: "external"
  },
  {
    label: "GitHub",
    href: profile.githubUrl,
    kind: "external"
  }
];
