import type { Lang } from "@/types/portfolio";
import { withBase } from "@/lib/withBase";

export type SectionKey =
  | "home"
  | "skills"
  | "projects"
  | "experience"
  | "speaking"
  | "profile"
  | "contact";

export interface SectionDefinition {
  key: SectionKey;
  id: Record<Lang, string>;
  label: Record<Lang, string>;
}

export const SECTIONS: readonly SectionDefinition[] = [
  { key: "home", id: { id: "beranda", en: "home" }, label: { id: "Beranda", en: "Home" } },
  { key: "skills", id: { id: "keahlian", en: "skills" }, label: { id: "Keahlian", en: "Skills" } },
  { key: "projects", id: { id: "proyek", en: "projects" }, label: { id: "Proyek", en: "Projects" } },
  { key: "experience", id: { id: "pengalaman", en: "experience" }, label: { id: "Pengalaman", en: "Experience" } },
  { key: "speaking", id: { id: "narasumber", en: "speaking" }, label: { id: "Narasumber", en: "Speaking" } },
  { key: "profile", id: { id: "profil", en: "profile" }, label: { id: "Profil", en: "Profile" } },
  { key: "contact", id: { id: "kontak", en: "contact" }, label: { id: "Kontak", en: "Contact" } },
] as const;

export function getSectionId(key: SectionKey, lang: Lang): string {
  const section = SECTIONS.find((item) => item.key === key);
  return section ? section.id[lang] : key;
}

export function getNavItems(lang: Lang, prefixWithBase = false) {
  return SECTIONS.map((section) => {
    const hash = `#${section.id[lang]}`;
    return {
      key: section.key,
      id: section.id[lang],
      label: section.label[lang],
      href: prefixWithBase ? withBase(lang === "en" ? `en/${hash}` : hash) : hash,
    };
  });
}

export const HASH_MAP_ID_TO_EN: Record<string, string> = Object.fromEntries(
  SECTIONS.map((s) => [`#${s.id.id}`, `#${s.id.en}`])
);

export const HASH_MAP_EN_TO_ID: Record<string, string> = Object.fromEntries(
  SECTIONS.map((s) => [`#${s.id.en}`, `#${s.id.id}`])
);
