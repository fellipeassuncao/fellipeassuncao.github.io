// Notícias, palestras e participação em eventos. Fonte: Currículo Lattes.
// Para adicionar uma notícia, inclua um item no topo da lista (mais recente primeiro).

export interface NewsItem {
  year: number;
  text: string;
  url?: string;
}

export const news: NewsItem[] = [
  {
    year: 2026,
    text: "Capítulo sobre IA generativa, ciência aberta e ensino superior publicado no livro Educação digital: caminhos para a transformação educacional (Editora UFMG), que também co-organizei.",
    url: "https://www.editoraufmg.com.br/#/pages/ebook/1152",
  },
  {
    year: 2026,
    text: "Ministrei o curso Inteligência Artificial na Educação: ferramentas e estratégias para professores no Curso de Verão da DEDD/UFMG.",
  },
  {
    year: 2025,
    text: "Artigo sobre IA generativa, ontologias e indexação de imagens com a abordagem de Panofsky apresentado no ONTOBRAS 2025.",
    url: "https://www.inf.ufrgs.br/ontobras/wp-content/uploads/2025/10/ONTOBRAS_2025_paper_20.pdf",
  },
  {
    year: 2025,
    text: "Dois trabalhos apresentados no VIII Encontro da ISKO Brasil, incluindo a ferramenta de tradução de termos científicos com tesauros multilíngues, destacada em notícia do Ibict.",
    url: "https://www.gov.br/ibict/pt-br/central-de-conteudos/noticias/2025/julho/pesquisadores-do-ibict-apresentam-trabalhos-no-viii-encontro-isko-brasil",
  },
  {
    year: 2025,
    text: "Início no DATALAB da UFRGS como pesquisador bolsista em IA para indexação e recuperação da informação científica.",
  },
];

export interface Talk {
  year: number;
  title: string;
  kind: string;
  event: string;
  url?: string;
}

export const talks: Talk[] = [
  {
    year: 2025,
    title: "A reconfiguração do conhecimento científico na era digital: interações éticas entre IAG, Ciência Aberta e Educação",
    kind: "Apresentação de trabalho",
    event: "7º FEISC · UFRGS, Porto Alegre",
    url: "https://www.ufrgs.br/feisc/feisc7",
  },
  {
    year: 2025,
    title: "Mediação da sessão do eixo Dados, Tecnologia e Inovação",
    kind: "Mediação",
    event: "7º FEISC · UFRGS, Porto Alegre",
    url: "https://www.ufrgs.br/feisc/feisc7/index.php?id=programacao",
  },
  {
    year: 2025,
    title: "Inteligência Artificial na Educação: ferramentas e estratégias para professores",
    kind: "Apresentação oral e pôster",
    event: "21º ESUD / 10º CIESUD (Belo Horizonte) e 7º FEISC",
  },
  {
    year: 2025,
    title: "Pesquisadores do Ibict apresentam trabalhos no VIII Encontro ISKO Brasil",
    kind: "Mídia",
    event: "Notícia do Ibict",
    url: "https://www.gov.br/ibict/pt-br/central-de-conteudos/noticias/2025/julho/pesquisadores-do-ibict-apresentam-trabalhos-no-viii-encontro-isko-brasil",
  },
  {
    year: 2024,
    title: "Qualidade e Inovação em EAD e Educação Digital",
    kind: "Apresentação oral",
    event: "I Workshop de Educação a Distância e Educação Digital (I WEDD) · UFMG",
    url: "https://www.ufmg.br/dedd/wedd/",
  },
  {
    year: 2021,
    title: "Série de palestras sobre Python e carreira em desenvolvimento",
    kind: "Webinar",
    event: "Mentorama · YouTube",
    url: "https://www.youtube.com/watch?v=wYPtvhxR5OY&list=PLyJDjM4K7hRDmf_oj8pxYKHnYmtkFutfk",
  },
  {
    year: 2010,
    title: "Algumas palavras acerca da pesquisa em tecnologia assistiva no Brasil",
    kind: "Conferência",
    event: "VI Seminário Sociedade Inclusiva · PUC Minas",
  },
];

export const organizing = [
  { year: 2025, text: "Comissão organizadora (infraestrutura tecnológica) do 21º ESUD / 10º CIESUD", url: "https://www.ufmg.br/dedd/esud2025/comissao-organizadora/" },
  { year: 2025, text: "Comissão de comunicação do 7º Fórum de Estudos em Informação, Sociedade e Ciência (FEISC/UFRGS)", url: "https://www.ufrgs.br/feisc/feisc7/index.php?id=comissoes" },
  { year: 2010, text: "Equipe de organização do XXX Congresso da Sociedade Brasileira de Computação" },
];
