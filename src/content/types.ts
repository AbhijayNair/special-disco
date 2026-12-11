export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
};

export type Experience = {
  kind: "work" | "education";
  organization: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags?: string[];
};

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  platform: "linkedin" | "github" | "instagram";
  label: string;
  href: string;
};
