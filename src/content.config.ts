import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Artigos do blog ("Bastidores da Operação e Entregas").
 * Um arquivo .md por artigo em src/content/artigos/. O nome do arquivo vira o slug da URL:
 * src/content/artigos/login-caiu-em-tres-sistemas.md -> /artigos/login-caiu-em-tres-sistemas/
 */
const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: z.object({
    /** H1 da página. Pergunta que alguém de operação faria no Google. */
    title: z.string(),
    /** Versão curta para o <title>: "[seoTitle] | Ynaia Yleran Lelis" deve ficar entre 50 e 60 caracteres. */
    seoTitle: z.string().optional(),
    /** Meta description, entre 140 e 155 caracteres. */
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Categoria mostrada no feed e no cabeçalho do artigo (ex.: "Gestão de Crise"). */
    category: z.string(),
    /** Tags no formato do site, em minúsculo e com cerquilha (ex.: "#operacoes"). */
    tags: z.array(z.string()),
    draft: z.boolean().default(false),
  }),
});

export const collections = { artigos };
