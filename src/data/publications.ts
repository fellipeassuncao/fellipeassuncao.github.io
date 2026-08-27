export interface Publication {
  year: number;
  title: string;
  citations?: number;
  language?: string;
}

export const publications: Publication[] = [
  {
    year: 2026,
    title:
      "A INTELIGÊNCIA ARTIFICIAL GENERATIVA DA EDUCAÇÃO SUPERIOR A DISTÂNCIA: DESAFIOS ÉTICOS NA PRODUÇÃO DE CONTEÚDO",
    language: "Português",
  },

  {
    year: 2025,
    title:
      "Inteligência artificial e a indexação de imagens com o Método Iconográfico de Panofsky",
    citations: 4,
    language: "Português",
  },

  {
    year: 2025,
    title:
      "Utilizando Inteligência Artificial e Tesauros Multilíngues para a Construção de uma Ferramenta de Tradução de Termos Científicos",
    language: "Português",
  },

  {
    year: 2025,
    title:
      "Use of Generative Artificial Intelligence and Ontologies for Thematic Indexing of Images: A Panofskian Iconographic Approach",
    language: "English",
  },

  {
    year: 2023,
    title:
      "A graph-based superpixel segmentation method for measuring pressure ulcers",
    citations: 1,
    language: "English",
  },

  {
    year: 2022,
    title:
      "UM MÉTODO DE SEGMENTAÇÃO DE SUPERPIXEL COM BASE EM GRAFO PARA CALCULAR MEDIÇÕES DE ÚLCERAS POR PRESSÃO",
    language: "Português",
  },

  {
    year: 2013,
    title:
      "Sistemas de gestão de conteúdo web como ferramenta para gestão do conhecimento organizacional",
    language: "Português",
  },

  {
    year: 2010,
    title:
      "Criação do portal de informação do Núcleo de Apoio à Inclusão do Aluno com Necessidades Educacionais Especiais, NAI",
    language: "Português",
  },

  {
    year: 2008,
    title: "Infoxzone",
    language: "Português",
  },

  {
    year: 2008,
    title:
      "Algumas palavras acerca da pesquisa em tecnologia assistiva no Brasil",
    language: "Português",
  },
];