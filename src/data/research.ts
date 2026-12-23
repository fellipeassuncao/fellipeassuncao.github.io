// Pesquisa: fonte única para a página Pesquisa e para o resumo da página inicial.
// O título da pesquisa atual aparece só daqui: troque aqui para mudar no site todo.

export const currentResearch = {
  title: "Enriquecimento semântico de metadados científicos com Sistemas de Organização do Conhecimento",
  short: "Enriquecimento semântico de metadados científicos",
  summary:
    "Quem busca “infarto” numa base científica perde, sem perceber, os estudos que escrevem “ataque cardíaco” ou “myocardial infarction”, e uma revisão de literatura pode sair incompleta por isso. Investigo como vocabulários científicos, como os tesauros de saúde DeCS/MeSH, podem enriquecer as informações que descrevem cada artigo (os metadados), para que a busca na SciELO encontre o que importa, em qualquer idioma.",
  details: [
    "O ponto de partida será um corpus de metadados da SciELO em Ciências da Saúde, vinculado aos conceitos multilíngues do DeCS/MeSH por meio de regras explícitas de vinculação e desambiguação.",
    "As próximas etapas, em andamento, são um protótipo para comparar três estratégias de recuperação (busca lexical, busca semântica com embeddings e busca enriquecida por vocabulário controlado) e uma revisão de escopo sobre o tema, segundo as diretrizes JBI e PRISMA-ScR.",
  ],
  keywords: ["Recuperação da informação", "Tesauros DeCS/MeSH", "Metadados científicos", "Ciência aberta", "SciELO", "Modelos de linguagem"],
  status: "Em andamento",
};

export interface ResearchOutput {
  title: string;
  kind: string;
  year: string;
  description: string;
  href?: string;
  external?: boolean;
}

// Resultados já produzidos nesta linha de pesquisa.
export const outputs: ResearchOutput[] = [
  {
    title: "Expansor de Buscas",
    kind: "Ferramenta",
    year: "2025",
    description:
      "Expande termos de busca da área da saúde com traduções e sinônimos do MeSH, do DeCS e da Wikipédia e, opcionalmente, do ChatGPT. Versão 1.0.0 com código aberto, desenvolvida no DATALAB/UFRGS.",
    href: "/research/expansor-de-buscas",
  },
  {
    title: "Utilizando inteligência artificial e tesauros multilíngues para a construção de uma ferramenta de tradução de termos científicos",
    kind: "Artigo · VIII Encontro da ISKO Brasil",
    year: "2025",
    description: "Apresentação da abordagem que combina vocabulários controlados e IA para a tradução de termos científicos.",
    href: "https://isko.org.br/ojs/index.php/iskobrasil/article/view/82",
    external: true,
  },
];

export const groups = [
  {
    name: "DATALAB",
    institution: "Universidade Federal do Rio Grande do Sul (UFRGS)",
    period: "2025 – atual",
    role: "Pesquisador bolsista",
    description: "IA aplicada à indexação e recuperação de informação científica com tesauros da saúde (MeSH e DeCS).",
  },
  {
    name: "NEEDED",
    institution: "Universidade Federal de Minas Gerais (UFMG)",
    period: "2024 – atual",
    role: "Pesquisador",
    description: "Inteligência artificial na educação a distância e educação digital, vinculado à DEDD/UFMG.",
  },
];

// Outras linhas e pesquisas anteriores.
export const otherLines = [
  {
    title: "IA generativa no ensino superior",
    period: "2025 – atual",
    description:
      "Desafios éticos da IA generativa na produção de conteúdo e na educação científica, em diálogo com a ciência aberta. Resultou em trabalhos no ESUD/CIESUD e no FEISC e em capítulo de livro pela Editora UFMG.",
    href: "/publications",
    linkLabel: "Ver publicações",
  },
  {
    title: "Indexação temática de imagens com IA e ontologias",
    period: "2025",
    description:
      "Uso de IA generativa e ontologias para indexar imagens segundo o método iconográfico de Panofsky, com curadoria humana. Trabalhos apresentados na ISKO Brasil e no ONTOBRAS.",
    href: "/publications",
    linkLabel: "Ver publicações",
  },
  {
    title: "Segmentação de úlceras por pressão",
    period: "2017 – 2022",
    description:
      "Mestrado em Informática (PUC Minas): método de segmentação de superpixels baseado em grafos para medir úlceras por pressão em imagens, publicado na IEEE Latin America Transactions.",
    href: "https://doi.org/10.1109/TLA.2023.10244178",
    linkLabel: "Ler o artigo",
    external: true,
  },
  {
    title: "PITANE · Portal de Informações sobre Tecnologia Assistiva",
    period: "2009 – 2014",
    description:
      "Portal de informações sobre tecnologia assistiva para pessoas com necessidades especiais, do Núcleo de Apoio à Inclusão da PUC Minas. Desenvolvido em iniciação científica e publicado pela PUC Minas em 2014.",
    href: "http://www.contagem.pucminas.br/pitane/",
    linkLabel: "Visitar o portal",
    external: true,
  },
];
