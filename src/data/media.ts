// Vídeos e repositórios ligados aos projetos.
//
// ÚLTIMOS VÍDEOS: entram sozinhos, a partir do canal configurado em
// src/data/profile.ts (campo youtube). Não precisa listar aqui.
//
// VÍDEOS EM DESTAQUE (abaixo): escolhidos à mão. Copie o ID do link do YouTube.
//   https://www.youtube.com/watch?v=ABC123xyz  →  id: "ABC123xyz"
//   Para uma playlist, preencha também `list` (o valor depois de "list=").
// Use `project` com o mesmo título de um projeto em src/pages/projects/index.astro
// para que o botão "Assistir vídeo" apareça no projeto.
//
// REPOSITÓRIOS: use "usuario/repositorio" e o mesmo título do projeto em
// `project` para que o botão "Ver código" apareça no projeto.

export interface Video {
  id: string;
  list?: string;
  title: string;
  description: string;
  year: number;
  topic: string;
  project?: string;
}

export interface Repo {
  repo: string;
  title?: string;
  description?: string;
  project?: string;
}

export const videos: Video[] = [
  {
    id: "wYPtvhxR5OY",
    list: "PLyJDjM4K7hRDmf_oj8pxYKHnYmtkFutfk",
    title: "Python e carreira em desenvolvimento",
    description:
      "Série de aulas introdutórias sobre como se tornar programador Python: jornada de aprendizado, carreira e primeiros comandos. Produzida para a Mentorama.",
    year: 2021,
    topic: "Educação · Programação",
    project: "Python do Zero",
  },
];

export const repos: Repo[] = [
  // Exemplo:
  // { repo: "fellipeassuncao/expansor-de-buscas", project: "Expansor de Buscas" },
];
