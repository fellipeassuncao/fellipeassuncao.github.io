// Dados pessoais e acadêmicos centralizados.
// Fonte: Currículo Lattes (atualizado em 15/12/2026).
// Para atualizar o site, edite este arquivo e o publications.ts.

export const profile = {
  name: "Felipe Assunção",
  fullName: "Felipe Moreira de Assunção",
  citationName: "ASSUNÇÃO, F. M.",
  headline: "Pesquisador em Inteligência Artificial e Ciência da Informação",
  location: "Belo Horizonte · Brasil",
  summary:
    "Felipe Moreira de Assunção faz a IA encontrar a resposta certa nos documentos das organizações e pesquisa como tornar a ciência mais fácil de encontrar com IA e vocabulários científicos.",

  photo: {
    src: "/images/felipe-assuncao-640.webp",
    fallback: "/images/felipe-assuncao-640.jpg",
    small: "/images/felipe-assuncao-480.webp",
    width: 640,
    height: 961,
    alt: "Retrato de Felipe Assunção, de óculos e barba, com blazer e camisa pretos sobre fundo cinza.",
  },
  cv: {
    pt: "/cv/Felipe-Assuncao-CV-PT.pdf",
    en: "/cv/Felipe-Assuncao-CV-EN.pdf",
  },

  // Deixe em branco ("") para esconder um link.
  // E-mail: preencha só se quiser exibi-lo publicamente (ex.: "felipemassuncao@gmail.com").
  email: "felipemassuncao@gmail.com",
  // YouTube: preencha o @ do canal (ex.: "@prof.felipeassuncao").
  // Se souber, preencha também o ID do canal (começa com "UC"): é mais confiável.
  // Onde achar o ID: YouTube Studio > Configurações > Canal > Configurações avançadas.
  youtube: {
    handle: "@felipeassuncao",
    channelId: "UCplsddv4qzBNwrWRxC9GE4A",
    latest: 6, // quantos vídeos recentes mostrar na página Vídeos
  },

  // group "academic": perfis acadêmicos · group "social": redes e código
  links: [
    { label: "Currículo Lattes", url: "https://lattes.cnpq.br/4926043479130073", group: "academic" },
    { label: "ORCID", url: "https://orcid.org/0000-0001-9975-5347", group: "academic" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=EypR1rYAAAAJ&hl=pt-BR", group: "academic" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/felipemassuncao", group: "social" },
    { label: "GitHub", url: "https://github.com/fellipeassuncao", group: "social" },
    { label: "Instagram", url: "https://www.instagram.com/prof.felipeassuncao", group: "social", handle: "@prof.felipeassuncao" },
    { label: "Medium", url: "https://medium.com/@felipemassuncao", group: "social" },
  ] as ProfileLink[],
};

export interface ProfileLink {
  label: string;
  url: string;
  group: "academic" | "social";
  handle?: string;
}

const yt = profile.youtube;
const youtubeUrl = yt.handle
  ? `https://www.youtube.com/${yt.handle.startsWith("@") ? yt.handle : "@" + yt.handle}`
  : yt.channelId
    ? `https://www.youtube.com/channel/${yt.channelId}`
    : "";
if (youtubeUrl) {
  profile.links.splice(5, 0, { label: "YouTube", url: youtubeUrl, group: "social", handle: yt.handle || undefined });
}

export const academicLinks = profile.links.filter((l) => l.url && l.group === "academic");
export const socialLinks = profile.links.filter((l) => l.url && l.group === "social");
export const youtubeChannelUrl = youtubeUrl;

export const education = [
  {
    period: "2017 – 2022",
    degree: "Mestrado em Informática",
    institution: "PUC Minas · bolsista CAPES",
    detail:
      "Dissertação: Um método de segmentação de superpixel com base em grafo para calcular medições de úlceras por pressão. Orientador: Silvio Jamil F. Guimarães.",
  },
  {
    period: "2024 – 2025",
    degree: "Especialização em Transformação Digital e Liderança",
    institution: "Conquer Business School",
  },
  {
    period: "2012 – 2013",
    degree: "Especialização em Gestão Estratégica da Informação",
    institution: "UFMG · bolsista FUNDEP",
    detail:
      "Monografia: Sistemas de gestão de conteúdo web como ferramenta para gestão do conhecimento organizacional. Orientador: Mauricio Barcellos de Almeida.",
  },
  {
    period: "2007 – 2010",
    degree: "Graduação em Sistemas de Informação",
    institution: "PUC Minas · bolsista PROUNI",
  },
];

// area: "research" ou "teaching" aparece em Pesquisa ou Docência; sem area, em Sobre (trajetória).
export const experience: { period: string; role: string; institution: string; detail?: string; area?: "research" | "teaching" }[] = [
  {
    period: "2025 – atual",
    role: "Pesquisador bolsista · DATALAB",
    area: "research",
    institution: "Universidade Federal do Rio Grande do Sul (UFRGS)",
    detail:
      "IA aplicada à indexação e recuperação de informação científica com tesauros da área da saúde (MeSH e DeCS).",
  },
  {
    period: "2024 – atual",
    role: "Pesquisador · Grupo de Pesquisa NEEDED",
    area: "research",
    institution: "UFMG · Diretoria de Educação a Distância e Educação Digital",
    detail: "Linha de pesquisa: Inteligência Artificial na Educação a Distância e Educação Digital.",
  },
  {
    period: "2013 – atual",
    role: "Gestor administrativo, financeiro e de compras",
    institution: "Laboratório Multiusuário de Computação Científica (LCC/CENAPAD) · UFMG",
    detail: "Técnico-administrativo da UFMG desde 2009.",
  },
  {
    period: "2020 – 2024",
    role: "Professor",
    area: "teaching",
    institution: "Instituto de Gestão em Tecnologia da Informação (IGTI)",
    detail: "Redes Neurais Convolucionais e Processamento de Linguagem Natural.",
  },
  {
    period: "2020 – 2023",
    role: "Mentor e professor",
    area: "teaching",
    institution: "Mentorama",
    detail: "Mentor e desenvolvedor do curso Python do Zero.",
  },
  {
    period: "2023",
    role: "Engenheiro de Visão Computacional",
    institution: "Nesa Solutions",
  },
  {
    period: "2022",
    role: "Cientista de Dados",
    institution: "Rocketmat · FUNDEP",
  },
  {
    period: "2007 – 2009",
    role: "Assistente administrativo",
    institution: "Prefeitura de Belo Horizonte",
  },
];

export const awards = [
  {
    year: 2009,
    title: "1º lugar no Programa S2B Microsoft (Web Media Interactive)",
    detail: "Melhor nota em todas as etapas · Microsoft Innovation Center",
  },
];

export const exhibitions = [
  { year: 2016, title: "Retrato sobre a matéria – Quarto 402", place: "Escola de Cultura e Arte, CENEX/EBA/UFMG" },
  { year: 2015, title: "Exposição de Fé", place: "UFMG" },
  { year: 2014, title: "E lá dentro o que é que tem?", place: "UFMG" },
];
