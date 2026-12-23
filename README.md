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

Páginas: Início, Serviços (Diagnóstico, Implantação, Palestras, Mentoria), Diagnóstico online, Artigos, Pesquisa (com o Expansor de Buscas), Publicações, Docência, Vídeos, Sobre (com o CV), Contato e a versão em inglês (`/en`).

- **Serviços, método MAPA, contato e provas:** `src/data/business.ts`
- **Conteúdo editável pelo painel:** `src/content/artigos/` e `src/data/cms/*.json` Os endereços antigos `/projects` e `/news` redirecionam automaticamente.

Para buscadores: `sitemap.xml` (gerado por `src/pages/sitemap.xml.ts`) e `public/robots.txt`.

## Painel de conteúdo (publicar sem mexer em código)

O site tem um painel em `/admin` (Decap CMS) para publicar e editar:
- **Artigos** (com editor visual, imagem de capa e rascunho)
- **Novidades, palestras e eventos**
- **Publicações**
- **Vídeos em destaque e repositórios do GitHub**

**No seu computador:**
```bash
npx decap-server      # numa janela do terminal
npm run dev           # em outra janela
```
Abra http://localhost:4321/admin, edite e salve. Depois publique com `git add -A`, `git commit` e `git push`.

**Online, de qualquer lugar:** o GitHub Pages não faz login sozinho. Para usar o painel direto no site
publicado, é preciso um pequeno serviço de login pelo GitHub (por exemplo, um Cloudflare Worker gratuito)
ou migrar a hospedagem para Netlify ou Cloudflare Pages. Os textos ficam no mesmo lugar; só muda o login.

## Leads do diagnóstico online (planilha + aviso por e-mail)

O formulário que aparece depois da nota envia os dados para uma planilha Google sua e manda
um aviso para o seu e-mail, com prioridade Alta, Média ou Baixa. Não há custo.

1. Siga as instruções no topo de `docs/leads-apps-script.gs` (cerca de 10 minutos).
2. Cole a URL `/exec` em `leads.endpoint`, em `src/data/business.ts`, e publique.
3. Na planilha, use as colunas `status` e `observacoes` como um CRM simples.

## Rodar localmente

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # gera ./dist
```

## Domínio próprio (opcional)

Para usar um domínio como `felipeassuncao.com.br`, crie `public/CNAME` com o domínio, aponte o DNS para o GitHub Pages e altere `site` em `astro.config.mjs`.
