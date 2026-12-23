// Negócio: serviços, método, contato e provas. Fonte única para as páginas de
// serviço, a página inicial, o contato e o diagnóstico online.

export const contact = {
  // Só números, com DDI e DDD. Ex.: "5531999999999". Vazio esconde os botões de WhatsApp.
  whatsapp: "",
  // Link de agendamento (Cal.com, Calendly ou Google Agenda). Vazio leva à página de contato.
  scheduling: "",
};

// Leads do diagnóstico online. As respostas vão para uma planilha Google sua,
// com aviso por e-mail (veja docs/leads-apps-script.gs e o README).
export const leads = {
  // URL do "App da Web" do Google Apps Script (termina em /exec).
  // Vazio: o formulário abre o e-mail do visitante já preenchido, como plano B.
  endpoint: "",
  // Vagas do Raio-X ao vivo por mês (aparece no texto da oferta).
  raioXVagas: 2,
};

// Empresa (Infoxzone): ainda não criada. Quando existir, preencha e marque
// "company: true" no serviço correspondente para exibir o selo.
export const company = {
  name: "Infoxzone",
  endorsement: "por Felipe Assunção",
};

// Método próprio: aparece no site todo e dá nome ao processo.
export const method = {
  name: "Método MAPA",
  summary: "Antes de colocar a IA para responder, organizar o que ela vai consultar e medir se ela acerta.",
  steps: [
    { letter: "M", title: "Mapear", text: "Fontes, usuários e as perguntas reais que a organização precisa responder." },
    { letter: "A", title: "Arrumar", text: "Metadados, vocabulário controlado e estrutura: a base semântica da busca." },
    { letter: "P", title: "Perguntar", text: "Testar consultas reais na busca e na IA, com os documentos da organização." },
    { letter: "A", title: "Avaliar", text: "Medir acertos com casos de teste e manter a curadoria humana no circuito." },
  ],
};

export interface Service {
  slug: string;
  tier: string;
  name: string;
  short: string;
  promise: string;
  accent: "cobalt" | "plum";
  company?: boolean;
  facts: { label: string; value: string }[];
  forWho: string[];
  notFor: string[];
  includes: string[];
  process: { title: string; text: string }[];
  bonus?: string;
  guarantee?: string;
  scarcity?: string;
  faq: { q: string; a: string }[];
  cta: string;
  intent: string;
}

export const services: Service[] = [
  {
    slug: "diagnostico",
    tier: "Para organizações",
    name: "Diagnóstico de busca e IA",
    short: "Descubra, com números, se a IA vai encontrar as respostas certas nos documentos da sua organização.",
    promise:
      "Em até três semanas, você descobre, com números, se a IA vai encontrar as respostas certas nos seus documentos, e recebe um plano do que ajustar, em ordem de prioridade.",
    accent: "cobalt",
    facts: [
      { label: "Prazo", value: "2 a 3 semanas" },
      { label: "Seu esforço", value: "Acesso ao acervo e 2 reuniões" },
      { label: "Investimento", value: "Sob proposta" },
    ],
    forWho: [
      "Organizações que vão colocar IA para responder sobre os próprios documentos",
      "Quem já usa IA ou busca interna e percebe respostas erradas ou incompletas",
      "Bibliotecas, editoras científicas, saúde, órgãos públicos e escritórios com grandes acervos",
    ],
    notFor: [
      "Quem procura só um chatbot pronto, sem olhar para os próprios dados",
      "Acervos muito pequenos, em que uma busca simples já resolve",
    ],
    includes: [
      "Entrevistas com quem usa e quem mantém a informação",
      "Auditoria de metadados, vocabulário e estrutura do acervo",
      "Teste com consultas reais, com medição de acertos",
      "Nota de 0 a 100 da prontidão dos seus documentos para a IA",
      "Relatório com plano de ação priorizado por impacto e esforço",
      "Apresentação dos resultados para a equipe",
    ],
    process: [
      { title: "Conversa inicial", text: "Entendemos o acervo, os usuários e o que a organização espera da IA." },
      { title: "Mapear e arrumar", text: "Análise das fontes, dos metadados e do vocabulário em uso." },
      { title: "Perguntar e avaliar", text: "Teste com consultas reais e medição de acertos." },
      { title: "Entrega", text: "Relatório, nota e plano de ação apresentados à equipe." },
    ],
    bonus: "Nova medição 90 dias depois, para você ver a evolução.",
    guarantee: "Se o relatório não trouxer ao menos cinco melhorias acionáveis, você recebe o valor de volta.",
    scarcity: "Agenda limitada a poucos diagnósticos por mês, para manter a profundidade da análise.",
    faq: [
      {
        q: "Preciso já usar IA para fazer o diagnóstico?",
        a: "Não. O diagnóstico é ainda mais útil antes de implantar, porque evita investir numa IA que vai responder mal.",
      },
      {
        q: "Meus documentos ficam seguros?",
        a: "Sim. O trabalho é feito sob acordo de confidencialidade, com acesso mínimo e apenas ao necessário para a análise.",
      },
      {
        q: "O que acontece depois do diagnóstico?",
        a: "Você pode executar o plano com a sua equipe ou contar com o meu acompanhamento nas etapas seguintes. A decisão é sua, com o plano em mãos.",
      },
      {
        q: "Como o resultado é medido?",
        a: "Fazemos perguntas reais da sua organização e contamos quantas vezes a busca e a IA trazem o documento certo, com as mesmas métricas usadas em pesquisa científica.",
      },
    ],
    cta: "Quero um diagnóstico",
    intent: "Olá, Felipe! Tenho interesse no diagnóstico de busca e IA para a minha organização.",
  },
  {
    slug: "palestras",
    tier: "Para equipes e eventos",
    name: "Palestras e workshops",
    short: "Sua equipe entende o que a IA faz bem, onde ela erra e como usá-la com critério.",
    promise:
      "Sua equipe sai sabendo o que a IA faz bem, onde ela erra e como usá-la com critério, com exemplos do próprio dia a dia.",
    accent: "cobalt",
    facts: [
      { label: "Formatos", value: "Palestra, workshop, curso" },
      { label: "Modalidade", value: "Presencial ou online" },
      { label: "Investimento", value: "Sob proposta" },
    ],
    forWho: [
      "Eventos corporativos, acadêmicos e de profissionais da informação",
      "Equipes que começam a usar IA e precisam de critérios comuns",
      "Universidades, bibliotecas e instituições de pesquisa",
    ],
    notFor: ["Quem busca uma apresentação genérica de ferramentas da moda"],
    includes: [
      "A IA é a ferramenta, o critério é humano: como usar IA sem terceirizar o julgamento",
      "Como fazer a IA encontrar a informação certa nos documentos da organização",
      "IA generativa na educação e na ciência: oportunidades e cuidados éticos",
      "Revisão de literatura e busca científica com IA, na prática",
    ],
    process: [
      { title: "Briefing", text: "Público, objetivo e contexto do evento ou da equipe." },
      { title: "Adaptação", text: "Exemplos e exercícios com casos da sua área." },
      { title: "Apresentação", text: "Palestra de 60 a 90 minutos ou workshop prático." },
      { title: "Material", text: "Guia de apoio para a equipe continuar aplicando." },
    ],
    faq: [
      {
        q: "Quais temas você apresenta?",
        a: "IA com critério, organização do conhecimento para IA, IA na educação e busca científica com IA. Os temas são adaptados ao público.",
      },
      {
        q: "Atende fora de Belo Horizonte?",
        a: "Sim, presencialmente sob consulta e online para qualquer lugar.",
      },
    ],
    cta: "Convidar para palestra",
    intent: "Olá, Felipe! Gostaria de convidar você para uma palestra ou workshop.",
  },
  {
    slug: "mentoria",
    tier: "Para pessoas",
    name: "Mentoria individual",
    short: "Acompanhamento individual para tirar do papel um projeto com IA, de pesquisa ou de organização da informação.",
    promise:
      "Você tira do papel um projeto com IA, de pesquisa ou de organização da informação, com método, prazo e alguém experiente ao lado.",
    accent: "cobalt",
    facts: [
      { label: "Formato", value: "Individual, encontros mensais" },
      { label: "Entrada", value: "Por aplicação" },
      { label: "Vagas", value: "Limitadas" },
    ],
    forWho: [
      "Pesquisadores que usam IA em revisão de literatura, dados ou métodos",
      "Profissionais da informação levando IA para bibliotecas e centros de documentação",
      "Líderes conduzindo um projeto de IA sobre os documentos da organização",
    ],
    notFor: [
      "Quem procura um curso introdutório (veja os vídeos e o conteúdo gratuito)",
      "Quem não tem um projeto concreto para desenvolver",
    ],
    includes: [
      "Encontros individuais sobre o seu projeto",
      "Plano de trabalho com metas e prazos",
      "Revisão de método, ferramentas e resultados",
      "Contato entre os encontros para dúvidas pontuais",
    ],
    process: [
      { title: "Aplicação", text: "Você conta o seu projeto e o que quer alcançar." },
      { title: "Conversa", text: "Avaliamos juntos se a mentoria é o melhor caminho." },
      { title: "Plano", text: "Definimos metas, ritmo e entregas." },
      { title: "Encontros", text: "Acompanhamento até o resultado combinado." },
    ],
    scarcity: "Poucas vagas por trimestre, para garantir atenção individual.",
    faq: [
      {
        q: "Por que a mentoria é por aplicação?",
        a: "Para garantir que o seu projeto se encaixa no que eu posso entregar. Se não for o caso, indico o melhor caminho.",
      },
      {
        q: "Preciso saber programar?",
        a: "Não. O foco é método e critério. Quando houver parte técnica, ela é adaptada ao seu nível.",
      },
    ],
    cta: "Quero aplicar",
    intent: "Olá, Felipe! Quero aplicar para a mentoria. Meu projeto é:",
  },
];

export const whatsappLink = (message: string) =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}` : "";

export const mailtoLink = (email: string, subject: string, body = "") =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
