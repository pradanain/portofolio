export type SocialChannel = "linkedin" | "github" | "whatsapp" | "x" | "instagram";

export interface SocialLinkItem {
  channel: SocialChannel;
  label: string;
  handle: { id: string; en: string };
  href: string;
}

export const SITE_CONFIG = {
  name: "Novanni Indi Pradana",
  givenName: "Novanni Indi",
  familyName: "Pradana",
  brandHandle: "pradanain",
  domain: "pradanain.id",
  alternateNames: [
    "pradanain",
    "Pradanain",
    "pradanain.id",
    "Novan Indi Pradana",
    "Novanni Pradana",
  ],
  siteAlternateNames: [
    "pradanain",
    "pradanain.id",
    "Portofolio Novanni Indi Pradana",
    "Novanni Indi Pradana Portfolio",
  ],
  roleHeadline: "Software Developer · Data Engineer · Statistician",
  jobTitle: "Software Developer & Data Engineer",
  email: "novanindipradana@gmail.com",
  cvFile: "cv_novanniindipradana.pdf",
  gaId: "G-DM214RN0X6",
  defaultSiteUrl: "https://pradanain.id",
  xHandle: "@pradanawae",
  organization: "BPS - Statistics Indonesia",
  alumniOf: "Politeknik Statistika STIS",
  address: {
    locality: "Bulungan",
    region: "Kalimantan Utara",
    country: "ID",
  },
  locationDisplay: {
    id: "Bulungan, Kalimantan Utara, Indonesia",
    en: "Bulungan, North Kalimantan, Indonesia",
  },
  knowsAbout: [
    "Software Development",
    "Data Engineering",
    "Web Application Development",
    "Workflow Automation",
    "Official Statistics",
    "Python",
    "Laravel",
    "Playwright",
    "SQL",
  ],
  sameAs: [
    "https://www.linkedin.com/in/novanniindipradana",
    "https://github.com/pradanain",
    "https://x.com/pradanawae",
    "https://instagram.com/pradanawae",
  ],
  socialLinks: [
    {
      channel: "linkedin",
      label: "LinkedIn",
      handle: { id: "/in/novanniindipradana", en: "/in/novanniindipradana" },
      href: "https://www.linkedin.com/in/novanniindipradana",
    },
    {
      channel: "github",
      label: "GitHub",
      handle: { id: "@pradanain", en: "@pradanain" },
      href: "https://github.com/pradanain",
    },
    {
      channel: "whatsapp",
      label: "WhatsApp",
      handle: { id: "Chat langsung", en: "Direct message" },
      href: "https://wa.me/6283836260392",
    },
    {
      channel: "x",
      label: "X",
      handle: { id: "@pradanawae", en: "@pradanawae" },
      href: "https://x.com/pradanawae",
    },
    {
      channel: "instagram",
      label: "Instagram",
      handle: { id: "@pradanawae", en: "@pradanawae" },
      href: "https://instagram.com/pradanawae",
    },
  ] satisfies SocialLinkItem[],
} as const;
