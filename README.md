# fellipeassuncao.github.io

Portfólio acadêmico de Felipe Assunção: pesquisa em Inteligência Artificial, Ciência da Informação, organização do conhecimento e educação digital.

Feito com [Astro](https://astro.build) e publicado no GitHub Pages a cada push na branch `main` (`.github/workflows/deploy.yml`).

## Como atualizar

Cada informação fica em um único arquivo de dados em `src/data/`:

- **Pesquisa atual, resultados, grupos e outras linhas:** `research.ts` (o título da pesquisa atual muda no site todo a partir daqui)
- **Publicações:** `publications.ts` (`featured: true` coloca na página inicial; o BibTeX é gerado sozinho)
- **Docência e cursos:** `teaching.ts` · **Palestras, eventos e novidades da página inicial:** `news.ts`
- **Dados pessoais, formação, atuação, links, foto e currículos:** `profile.ts`
- **YouTube automático:** campo `youtube` em `profile.ts`. Os últimos vídeos entram sozinhos; o site é republicado todo dia às 06:17 (Brasília).
- **Vídeos em destaque e repositórios ligados aos projetos:** `media.ts`
- **Estilo compartilhado (tipografia, seções, listas):** `src/styles/global.css`
- **Currículos em PDF:** `public/cv/` (substitua mantendo os nomes) · **Foto:** `public/images/`

Páginas: Início, Pesquisa (com o Expansor de Buscas), Publicações, Docência, Vídeos, Sobre (com o CV), Contato e a versão em inglês (`/en`). Os endereços antigos `/projects` e `/news` redirecionam automaticamente.

Para buscadores: `sitemap.xml` (gerado por `src/pages/sitemap.xml.ts`) e `public/robots.txt`.

## Rodar localmente

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # gera ./dist
```

## Domínio próprio (opcional)

Para usar um domínio como `felipeassuncao.com.br`, crie `public/CNAME` com o domínio, aponte o DNS para o GitHub Pages e altere `site` em `astro.config.mjs`.
