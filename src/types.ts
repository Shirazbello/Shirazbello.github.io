export type IconName =
  | "github"
  | "linkedin"
  | "orcid"
  | "mail"
  | "arrowUpRight"
  | "arrowRight"
  | "download"
  | "sun"
  | "moon"
  | "menu"
  | "close"
  | "pin"
  | "lock"
  | "copy"
  | "check"
  | "chevronLeft"
  | "chevronRight"
  | "expand";

export interface Social {
  label: string;
  url: string;
  icon: IconName;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  subtitle: string;
  /** Short availability line shown in the hero badge. Empty string hides it. */
  availability: string;
  location: string;
  siteUrl: string;
  tagline: string;
  status: { label: string; value: string }[];
  email: string;
  /** Path under public/, e.g. "resume.pdf". Empty string hides the button. */
  resume: string;
  /** Path under public/, e.g. "photo.jpg". Empty string shows the monogram. */
  photo: string;
  socials: Social[];
}

export interface Highlight {
  value: string;
  label: string;
}

export interface About {
  paragraphs: string[];
  focus: string[];
  beyond: string[];
}

export interface Job {
  company: string;
  location: string;
  period: string;
  roles: { title: string; period?: string }[];
  points: string[];
  tech: string[];
}

export interface Project {
  name: string;
  category: string;
  description: string;
  tech: string[];
  /** Shown in the card footer when there is no public link. */
  note?: string;
  repo?: string;
  live?: string;
  /** Private GitHub repo: shows a lock badge instead of a link visitors can't open. */
  private?: boolean;
  featured?: boolean;
}

export interface LiveWork {
  /** Product or system name. */
  name: string;
  /** Public URL of the live system. */
  url: string;
  /** Who it was built for (shown under the name). */
  client: string;
  /** Your part in it, e.g. "Designed & built" or "Co-built as partner". */
  role: string;
  /** Short type label, e.g. "B2B dealer portal". */
  category: string;
  /** One or two sentences: what it does and for whom. */
  summary: string;
  /** 2–4 concrete points shown in the preview dialog. */
  highlights: string[];
  tech: string[];
  /** Screenshot path under public/, e.g. "work/happybrains.webp". Omit to show a generated cover. */
  image?: string;
  /** "restricted" = login-protected or internal system: shows a lock badge next to the link. */
  access?: "public" | "restricted";
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  note?: string;
}

export interface Publication {
  authors: string;
  year: string;
  title: string;
  venue: string;
}

export interface Contact {
  heading: string;
  message: string;
}
