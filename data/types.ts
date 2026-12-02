export type PublicationType = "Journal Article" | "Conference Paper";

export type Locale = "zh" | "en";

export type LocalizedString = Readonly<Record<Locale, string>>;

export type PublicationLinks = {
  pdf?: string;
  doi?: string;
  code?: string;
  bibtex?: string;
};

export type PublicationImage = {
  src: string;
  alt: string;
};

export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number | null;
  status: string;
  reviewRound?: number;
  authorPosition?: number;
  authorRole?: LocalizedString;
  type: PublicationType;
  tags: string[];
  links: PublicationLinks;
  abstractImage?: PublicationImage;
  selected: boolean;
};

export type Project = {
  id: string;
  title: LocalizedString;
  period: string;
  role: LocalizedString;
  source: LocalizedString;
  description: LocalizedString;
  keywords: LocalizedString[];
};

export type PatentStatus = "granted" | "published" | "unknown";

export type Patent = {
  id: string;
  title: LocalizedString;
  publicationNumber: string;
  date: string;
  year: number;
  statusKey: PatentStatus;
  status: LocalizedString;
  inventors: LocalizedString;
  summary: LocalizedString;
  keywords: LocalizedString[];
  selected: boolean;
};

export type SoftwareCopyright = {
  id: string;
  title: LocalizedString;
  authors: LocalizedString;
  status: LocalizedString;
};

export type Award = {
  id: string;
  title: LocalizedString;
  year: number | LocalizedString;
  category: LocalizedString;
};

export type ContactLink = {
  label: string;
  href: string;
  kind: "email" | "external";
};
