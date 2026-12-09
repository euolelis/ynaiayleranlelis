import type { Locale, LocaleContent } from './types';
import { ptBR } from './pt-BR';
import { en } from './en';
import { es } from './es';

export type { Locale, LocaleContent } from './types';

export const defaultLocale: Locale = 'pt-BR';
export const locales: Locale[] = ['pt-BR', 'en', 'es'];

const contents: Record<Locale, LocaleContent> = {
  'pt-BR': ptBR,
  en,
  es,
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as string[]).includes(value);
}

export function getContent(locale?: string): LocaleContent {
  return isLocale(locale) ? contents[locale] : contents[defaultLocale];
}

const prefixes = locales.map((code) => contents[code].pathPrefix).filter((p) => p !== '');

/** Remove o prefixo de idioma de um pathname (ex.: '/en/artigos/' vira '/artigos/'). */
export function stripLocale(pathname: string): string {
  for (const prefix of prefixes) {
    if (pathname === prefix || pathname === `${prefix}/`) return '/';
    if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  }
  return pathname;
}

/** Devolve o mesmo caminho no idioma pedido, sempre com barra final. */
export function localizePath(pathname: string, target: Locale): string {
  const base = stripLocale(pathname);
  const path = `${contents[target].pathPrefix}${base}`;
  return path.endsWith('/') ? path : `${path}/`;
}
