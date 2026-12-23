import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { services } from "../data/business";

// Mapa do site para buscadores. Inclua aqui novas páginas que forem criadas.
const staticRoutes: { path: string; priority: string; alt?: string }[] = [
  { path: "/", priority: "1.0" },
  { path: "/servicos", priority: "0.9" },
  { path: "/diagnostico-online", priority: "0.8" },
  { path: "/artigos", priority: "0.7" },
  { path: "/research", priority: "0.9" },
  { path: "/research/expansor-de-buscas", priority: "0.7" },
  { path: "/publications", priority: "0.9" },
  { path: "/teaching", priority: "0.7" },
  { path: "/videos", priority: "0.6" },
  { path: "/about", priority: "0.8", alt: "/en" },
  { path: "/en", priority: "0.8", alt: "/about" },
  { path: "/contact", priority: "0.5" },
  { path: "/privacidade", priority: "0.2" },
];

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection("artigos")).filter((p) => !p.data.draft);
  const routes = [
    ...staticRoutes,
    ...services.map((s) => ({ path: `/servicos/${s.slug}`, priority: "0.9" })),
    ...posts.map((p) => ({ path: `/artigos/${p.id}`, priority: "0.6" })),
  ];
  const today = new Date().toISOString().slice(0, 10);
  const url = (p: string) => new URL(p, site).toString();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .map(
    (r) => `  <url>
    <loc>${url(r.path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r.priority}</priority>${
      r.alt
        ? `
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${url(r.path === "/en" ? r.alt : r.path)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url(r.path === "/en" ? r.path : r.alt)}"/>`
        : ""
    }
  </url>`
  )
  .join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
