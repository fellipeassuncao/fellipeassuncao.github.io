import novidadesData from "./cms/novidades.json";
// Os itens ficam em src/data/cms/novidades.json e podem ser editados pelo painel (/admin).
// Notícias, palestras e participação em eventos. Fonte: Currículo Lattes.
// Para adicionar uma notícia, inclua um item no topo da lista (mais recente primeiro).

export interface NewsItem {
  year: number;
  text: string;
  url?: string;
}

export const news: NewsItem[] = novidadesData.news as NewsItem[];

export interface Talk {
  year: number;
  title: string;
  kind: string;
  event: string;
  url?: string;
}

export const talks: Talk[] = novidadesData.talks as Talk[];

export const organizing = novidadesData.organizing as { year: number; text: string; url?: string }[];
