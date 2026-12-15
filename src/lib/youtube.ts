// Lê os vídeos mais recentes do canal pelo feed público (RSS) do YouTube,
// durante a publicação do site. Não precisa de chave de API.
// Se o feed falhar, a página mostra só os vídeos fixos de media.ts.

export interface FeedVideo {
  id: string;
  title: string;
  description: string;
  published: string; // AAAA-MM-DD
  url: string;
}

const UA = { "User-Agent": "Mozilla/5.0 (compatible; portfolio-build)", "Accept-Language": "pt-BR,pt;q=0.9" };

async function get(url: string, ms = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { headers: UA, signal: controller.signal });
    return res.ok ? await res.text() : "";
  } finally {
    clearTimeout(timer);
  }
}

function decode(text: string) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .trim();
}

function pick(xml: string, tag: string) {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]) : "";
}

async function resolveChannelId(handle: string) {
  const h = handle.startsWith("@") ? handle : `@${handle}`;
  const html = await get(`https://www.youtube.com/${h}`);
  const m =
    html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/) ||
    html.match(/"externalId":"(UC[\w-]{22})"/) ||
    html.match(/"channelId":"(UC[\w-]{22})"/);
  return m ? m[1] : "";
}

export async function loadLatestVideos(
  opts: { channelId?: string; handle?: string; latest?: number; includeShorts?: boolean }
): Promise<FeedVideo[]> {
  try {
    const channelId = opts.channelId || (opts.handle ? await resolveChannelId(opts.handle) : "");
    if (!channelId) return [];
    const xml = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    if (!xml) return [];
    const entries = xml.split("<entry>").slice(1).map((chunk) => chunk.split("</entry>")[0]);
    const videos = entries
      .map((entry) => {
        const link = entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? "";
        return {
          id: pick(entry, "yt:videoId"),
          title: pick(entry, "title"),
          description: pick(entry, "media:description"),
          published: pick(entry, "published").slice(0, 10),
          url: link,
        };
      })
      .filter((v) => v.id && (opts.includeShorts || !v.url.includes("/shorts/")));
    return videos.slice(0, opts.latest ?? 6);
  } catch {
    return [];
  }
}
