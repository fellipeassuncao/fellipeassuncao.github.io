import videosData from "./cms/videos.json";
// Vídeos em destaque e repositórios ficam em src/data/cms/videos.json (editáveis pelo painel /admin).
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

export const videos: Video[] = videosData.videos as Video[];

export const repos: Repo[] = videosData.repos as Repo[];
