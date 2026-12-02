import { localeInfo, locales, type Locale } from "../config/locales.ts";

export function localePath(locale: Locale, pagePath: `/${string}` = "/") {
  const path = pagePath.endsWith("/") ? pagePath : `${pagePath}/`;
  return `/${locale}${path}`;
}

export function localeLinks(pagePath: `/${string}` = "/") {
  return locales.map((locale) => ({
    locale,
    href: localePath(locale, pagePath),
    ...localeInfo[locale],
  }));
}
