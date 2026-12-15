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
}

export const publications: Publication[] = [
  {
    year: 2026,
    title:
      "Inteligência artificial generativa, ciência aberta e produção de conhecimento no ensino superior: oportunidades e desafios éticos em contextos digitais e a distância",
    authors: "ASSUNÇÃO, F. M.; VIEIRA, T. T.; LIMA, G. B.; TORRES, A. A. L.; ROCHA, A. A.",
    venue: "In: Educação digital: caminhos para a transformação educacional. Belo Horizonte: Editora UFMG",
    type: "Capítulo de livro",
    url: "https://www.editoraufmg.com.br/#/pages/ebook/1152",
    featured: true,
  },
  {
    year: 2026,
    title: "Educação digital: caminhos para a transformação educacional",
    authors: "ALMEIDA, A. C. C.; ASSUNÇÃO, F. M.; GONCALVES, B. O.; FERREIRA, C. G.; CARVALHO, V. L. M. (orgs.)",
    venue: "Belo Horizonte: Editora UFMG, 175 p.",
    type: "Livro organizado",
    url: "https://www.editoraufmg.com.br/#/pages/ebook/1152",
  },
  {
    year: 2025,
    title:
      "Uso de inteligência artificial generativa e ontologias para indexação temática de imagens: uma abordagem iconográfica de Panofsky",
    authors:
      "TORRES, A. A. L.; ROCHA, A. A.; MACULAN, B. C. M. S.; SILVA, G. R.; ASSUNÇÃO, F. M.; MARQUES, F. B.; AGANETTE, E. C.; SOUZA, A. J. C. O.",
    venue: "18th Seminar on Ontology Research in Brazil (ONTOBRAS 2025), São José dos Campos",
    type: "Trabalho completo em evento",
    url: "https://www.inf.ufrgs.br/ontobras/wp-content/uploads/2025/10/ONTOBRAS_2025_paper_20.pdf",
    featured: true,
  },
  {
    year: 2025,
    title:
      "Utilizando inteligência artificial e tesauros multilíngues para a construção de uma ferramenta de tradução de termos científicos",
    authors:
      "MONTEIRO, J. H. V.; MONTEIRO, M. E. V.; WENDT, L. G.; SEHN, A. P.; ASSUNÇÃO, F. M.; KREBS, L. M.; SILVA, F. C. C.",
    venue: "VIII Encontro da ISKO Brasil, Porto Alegre · Revista ISKO Brasil, v. 8",
    type: "Trabalho completo em evento",
    url: "https://isko.org.br/ojs/index.php/iskobrasil/article/view/82",
    featured: true,
  },
  {
    year: 2025,
    title: "Inteligência artificial e a indexação de imagens com o Método Iconográfico de Panofsky",
    authors: "TORRES, A. A. L.; MACULAN, B. C. M. S.; ROCHA, A. A.; ASSUNÇÃO, F. M.; MARQUES, F. B.; SILVA, G. R.",
    venue: "VIII Encontro da ISKO Brasil, Porto Alegre · Revista ISKO Brasil, v. 8",
    type: "Trabalho completo em evento",
    url: "https://isko.org.br/ojs/index.php/iskobrasil/article/view/116",
  },
  {
    year: 2025,
    title:
      "Inteligência artificial generativa e ciência aberta: oportunidades e desafios éticos para a produção e a educação científica na era digital",
    authors: "ASSUNÇÃO, F. M.; TORRES, A. A. L.",
    venue: "7º Fórum de Estudos em Informação, Ciência e Sociedade (FEISC), UFRGS, Porto Alegre",
    type: "Trabalho completo em evento",
    url: "https://brapci.inf.br/v/396909",
  },
  {
    year: 2025,
    title: "A inteligência artificial generativa na educação superior a distância: desafios éticos na produção de conteúdo",
    authors: "ASSUNÇÃO, F. M.; VIEIRA, T. T.; LIMA, G. B.; JUNQUEIRA, M. R.; SANTANA, V. A.",
    venue: "21º Congresso Brasileiro de Ensino Superior a Distância (ESUD) e 10º CIESUD, Belo Horizonte",
    type: "Trabalho completo em evento",
    url: "https://submissoes.netel.ufabc.edu.br/index.php/esud2025/article/view/37",
  },
  {
    year: 2025,
    title: "A inteligência artificial generativa na educação superior a distância: desafios éticos na produção de conteúdo",
    authors: "ASSUNÇÃO, F. M.; LIMA, G. B.; JUNQUEIRA, M. R.; VIEIRA, T. T.; SANTANA, V. A.",
    venue: "Conecta IF · XIV Semana de Produção Científica, IFB, Brasília",
    type: "Resumo expandido",
    url: "https://editora.ifb.edu.br/documents/278/RESUMOS-Volume-1_ajuste_final_-_print.pdf",
  },
  {
    year: 2023,
    title: "A graph-based superpixel segmentation method for measuring pressure ulcers",
    authors:
      "ASSUNÇÃO, F. M.; LARA E SILVA, R. H.; MACHADO, A.; RODRIGUES, P. S. S.; PATROCINIO, Z. K. G.; GUIMARÃES, S. J. F.",
    venue: "IEEE Latin America Transactions, v. 21, p. 797–805",
    type: "Artigo em periódico",
    url: "https://ieeexplore.ieee.org/document/10244178",
    doi: "10.1109/TLA.2023.10244178",
    featured: true,
  },
  {
    year: 2010,
    title: "Algumas palavras acerca da pesquisa em tecnologia assistiva no Brasil",
    authors: "ROCHA, E. C. F.; ASSUNÇÃO, F. M.; FERREIRA, M. F.",
    venue: "VI Seminário Sociedade Inclusiva, PUC Minas, Belo Horizonte",
    type: "Trabalho completo em evento",
  },
];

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
