import { type Translation } from './translation';
import { en } from './translations/en';
import { fr } from './translations/fr';

const intlLocales: Record<string, string> = {
  en: 'en-US',
  fr: 'fr-FR',
};

export const defaultLocale = 'en';
export const prefixDefaultLocale = false;
export const locales = Object.keys(intlLocales);
export const ogLocales: Record<string, string> = Object.fromEntries(
  Object.entries(intlLocales).map(([locale, intlLocale]) => [locale, intlLocale.replace('-', '_')])
);

const base = import.meta.env.BASE_URL;
const translations: Record<string, Translation> = { en, fr };

export function getStaticPaths() {
  return locales.map((lang) => ({
    params: { lang: lang === defaultLocale && !prefixDefaultLocale ? undefined : lang },
  }));
}

export function getLabels<K extends keyof Translation>(currentLocale: string | undefined, key: K): Translation[K] {
  const lang = currentLocale || defaultLocale;
  return translations[lang]?.[key] || translations[defaultLocale][key];
}

export function getRelativePath(pathname: string, locale: string): string {
  return pathname.replace(base, '/').replace(new RegExp(`^/${locale}(/|$)`), '/');
}

export function getNextLocale(currentLocale: string | undefined): string {
  const locale = currentLocale || defaultLocale;
  const currentLocaleIndex = locales.indexOf(locale);
  return locales[(currentLocaleIndex + 1) % locales.length];
}

export function getDateFormatter(currentLocale: string | undefined): Intl.DateTimeFormat {
  const intlLocale = intlLocales[currentLocale || defaultLocale];
  return new Intl.DateTimeFormat(intlLocale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
