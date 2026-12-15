# fellipeassuncao.github.io

Portfólio acadêmico de Felipe Assunção: pesquisa em Inteligência Artificial, Ciência da Informação, organização do conhecimento e educação digital.

Feito com [Astro](https://astro.build) e publicado no GitHub Pages a cada push na branch `main` (`.github/workflows/deploy.yml`).

## Como atualizar

- **Dados pessoais, formação, atuação, links:** `src/data/profile.ts`
- **Publicações:** `src/data/publications.ts` (marque `featured: true` para aparecer na página inicial; o BibTeX é gerado automaticamente)
- **Notícias, palestras e eventos:** `src/data/news.ts` (as 3 primeiras notícias aparecem na página inicial)
- **YouTube automático:** preencha `youtube.handle` (ou `channelId`) em `src/data/profile.ts`. Os últimos vídeos entram sozinhos; o site é republicado todo dia às 06:17 (Brasília) para buscar vídeos novos.
- **Vídeos em destaque e repositórios ligados aos projetos:** `src/data/media.ts` (instruções no topo do arquivo)
- **Foto:** `public/images/` · **Currículos em PDF:** `public/cv/` (substitua os arquivos mantendo os nomes)
- **Página em inglês:** `src/pages/en/index.astro` (texto revisado, não usa tradução automática)
- **Páginas:** `src/pages/`

A fonte dos dados é o Currículo Lattes. Ao atualizar o Lattes, atualize os dois arquivos acima.

## Rodar localmente

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # gera ./dist
```

## Domínio próprio (opcional)

Para usar um domínio como `felipeassuncao.com.br`, crie `public/CNAME` com o domínio, aponte o DNS para o GitHub Pages e altere `site` em `astro.config.mjs`.
