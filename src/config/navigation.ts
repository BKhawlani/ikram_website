import type { Locale } from "./locales.ts";

export const aboutAnchors = {
  ar: "عن-إكرام",
  en: "about-ikram",
  tr: "hakkimizda",
  id: "tentang-ikram",
} satisfies Record<Locale, string>;

export const navigation = [
  { slug: "about", label: "navAbout" },
  { slug: "careers", label: "navCareers" },
  { slug: "contact", label: "navContact" },
] as const;

export const homepageAnchors = {
  about: aboutAnchors,
  capabilities: { ar: "إكرام-بالأرقام", en: "ikram-in-numbers", tr: "rakamlarla-ikram", id: "ikram-dalam-angka" },
  services: { ar: "خدماتنا", en: "services", tr: "hizmetlerimiz", id: "layanan-kami" },
  "why-ikram": { ar: "لماذا-تختارنا", en: "why-choose-us", tr: "neden-bizi-secmelisiniz", id: "mengapa-memilih-kami" },
  partners: { ar: "شركاء-النجاح", en: "success-partners", tr: "basari-ortaklarimiz", id: "mitra-kesuksesan" },
} satisfies Record<string, Record<Locale, string>>;

export const footerNavigation = [
  navigation[0],
  { slug: "capabilities", label: "capabilitiesHeading" },
  { slug: "services", label: "servicesLabel" },
  { slug: "why-ikram", label: "whyIkramHeading" },
  { slug: "partners", label: "partnersHeading" },
  navigation[1],
  navigation[2],
] as const;

export type NavigationDestination = (typeof footerNavigation)[number]["slug"];
