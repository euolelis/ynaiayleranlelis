import type { FaqItem } from '../data/faq';

export type Locale = 'pt-BR' | 'en' | 'es';
export type FlagCode = 'br' | 'us' | 'es';

export interface Pillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
}

export interface Card {
  label: string;
  text: string;
}

export interface Article {
  date: string;
  category: string;
  title: string;
  summary: string;
  tags: string[];
  /** Rota do artigo publicado. Sem href, o item aparece como prévia ("Em breve"). */
  href?: string;
}

export interface LocaleContent {
  locale: Locale;
  /** Valor do atributo lang do <html> e do hreflang. */
  htmlLang: string;
  /** Valor do og:locale. */
  ogLocale: string;
  /** Prefixo de rota: '' para o idioma padrão, '/en' e '/es' para os demais. */
  pathPrefix: string;
  flag: FlagCode;
  /** Nome do idioma, no próprio idioma, para title e aria-label do seletor. */
  languageName: string;
  meta: {
    title: string;
    description: string;
    jobTitle: string;
    ogImageAlt: string;
    personDescription: string;
  };
  ui: {
    mainNav: string;
    navPillars: string;
    navArticles: string;
    navFaq: string;
    themeToggle: string;
    languageSwitcher: string;
    allTag: string;
  };
  hero: {
    name: string;
    paragraphs: string[];
  };
  cards: Card[];
  articles: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Article[];
  };
  pillars: {
    kicker: string;
    title: string;
    items: Pillar[];
  };
  faq: {
    kicker: string;
    title: string;
    items: FaqItem[];
  };
  allTags: string[];
}
