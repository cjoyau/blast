import { type Translation } from './translation';

interface TranslationModule {
  code: string;
  intl: string;
  labels: Translation;
}

const base = import.meta.env.BASE_URL;
const modules = import.meta.glob<TranslationModule>('./translations/*.ts', { eager: true });
const translations = Object.values(modules);

export const defaultLocale = 'en';
export const prefixDefaultLocale = false;
export const locales = translations.map(({ code }) => code);
export const ogLocales: Record<string, string> = Object.fromEntries(
  translations.map(({ code, intl }) => [code, intl.replace('-', '_')])
);

export function getStaticPaths() {
  return locales.map((lang) => ({
    params: { lang: lang === defaultLocale && !prefixDefaultLocale ? undefined : lang },
  }));
}

export function getLabels<K extends keyof Translation>(currentLocale: string | undefined, key: K): Translation[K] {
  return (
    translations.find(({ code }) => code === currentLocale)?.labels?.[key] ??
    translations.find(({ code }) => code === defaultLocale)!.labels[key]
  );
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
  const intl = translations.find(({ code }) => code === (currentLocale || defaultLocale))?.intl;
  return new Intl.DateTimeFormat(intl, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
