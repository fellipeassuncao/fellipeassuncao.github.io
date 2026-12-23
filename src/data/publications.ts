import publicacoesData from "./cms/publicacoes.json";
// Produção bibliográfica. Fonte: Currículo Lattes (15/12/2026).
// Para incluir um novo trabalho, copie um bloco e ajuste os campos.

export type PublicationType =
  | "Artigo em periódico"
  | "Livro organizado"
  | "Capítulo de livro"
  | "Trabalho completo em evento"
  | "Resumo expandido";

export interface Publication {
  year: number;
  title: string;
  authors: string;
  venue: string;
  type: PublicationType;
  url?: string;
  doi?: string;
  featured?: boolean;
  alsoAs?: { text: string; url?: string };
}

// Os itens ficam em src/data/cms/publicacoes.json e podem ser editados pelo painel (/admin).
export const publications: Publication[] = (publicacoesData.items as Publication[]).sort((x, y) => y.year - x.year);

export const publicationTypes: PublicationType[] = [
  "Artigo em periódico",
  "Livro organizado",
  "Capítulo de livro",
  "Trabalho completo em evento",
  "Resumo expandido",
];

// ---------- BibTeX ----------
const bibType: Record<PublicationType, string> = {
  "Artigo em periódico": "article",
  "Livro organizado": "book",
  "Capítulo de livro": "incollection",
  "Trabalho completo em evento": "inproceedings",
  "Resumo expandido": "inproceedings",
};

function slug(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .split(" ")
    .filter((word) => word.length > 3)[0] ?? "work";
}

export function bibtexKey(p: Publication) {
  const first = slug(p.authors.split(",")[0]);
  return `${first}${p.year}${slug(p.title)}`;
}

export function toBibtex(p: Publication) {
  const authors = p.authors
    .replace(/\s*\(orgs\.\)\s*$/, "")
    .split(";")
    .map((a) => a.trim())
    .filter(Boolean)
    .join(" and ");
  const venueField =
    p.type === "Artigo em periódico" ? "journal" :
    p.type === "Capítulo de livro" ? "booktitle" :
    p.type === "Livro organizado" ? "publisher" : "booktitle";
  const authorField = p.type === "Livro organizado" ? "editor" : "author";
  const fields = [
    `  title = {${p.title}}`,
    `  ${authorField} = {${authors}}`,
    `  ${venueField} = {${p.venue}}`,
    `  year = {${p.year}}`,
    p.doi ? `  doi = {${p.doi}}` : "",
    p.url ? `  url = {${p.url}}` : "",
  ].filter(Boolean);
  return `@${bibType[p.type]}{${bibtexKey(p)},\n${fields.join(",\n")}\n}`;
}
