export const languages = { en: "English", ar: "العربية", he: "עברית" };
export type Language = keyof typeof languages;
export const sections = ["home", "about", "services", "products", "contactus"] as const;
export type Section = typeof sections[number];

export function url(lang: Language, section: Section) {
  const prefix = lang === "en" ? "/" : "/" + lang + "/";
  return section === "home" ? prefix : prefix + section + "/";
}

export function localizedRoute({ lang, section = "home" }: { lang: string; section?: string }): { lang: Language; section: Section } {
  const page = sections.find(value => value === section);
  if ((lang !== "ar" && lang !== "he") || !page) throw new Error("Unknown localized route");
  return { lang: lang, section: page };
}
