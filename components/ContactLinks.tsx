import { BookOpen, ExternalLink, Github, Mail } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import { contactLinks } from "@/data/profile";

const icons = {
  Email: Mail,
  "Google Scholar": BookOpen,
  ORCID: ExternalLink,
  GitHub: Github
};

const labels = {
  Email: { zh: "邮箱", en: "Email" },
  "Google Scholar": { zh: "Google Scholar", en: "Google Scholar" },
  ORCID: { zh: "ORCID", en: "ORCID" },
  GitHub: { zh: "GitHub", en: "GitHub" }
};

export function ContactLinks() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {contactLinks.map((link) => {
        const Icon = icons[link.label as keyof typeof icons] ?? ExternalLink;
        const isExternal = link.href.startsWith("http");
        return (
          <a
            key={link.label}
            href={link.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            className="academic-link inline-flex items-center gap-1.5 font-medium"
          >
            <Icon aria-hidden="true" size={18} className="text-slate-500" />
            <LocalizedText text={labels[link.label as keyof typeof labels] ?? { zh: link.label, en: link.label }} />
          </a>
        );
      })}
    </div>
  );
}
