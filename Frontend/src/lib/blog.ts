/**
 * Blog data for the public site.
 *
 * Posts come from the Obsidian Six CMS (api.obsidiansix.com/api/blogs).
 * Until the old WordPress.com posts are imported into the CMS, the site falls
 * back to WordPress so no post disappears during the switch.
 */

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogSeo {
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  canonicalUrl?: string;
  ogImage?: string;
  noindex?: boolean;
}

export interface CmsPost {
  _id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage?: string;
  coverImageAlt?: string;
  author?: string;
  category?: string;
  tags?: string[];
  publishedAt?: string;
  updatedAt?: string;
  readingTime?: number;
  wordCount?: number;
  seo?: BlogSeo;
  faq?: BlogFaq[];
}

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const WP_API = "https://public-api.wordpress.com/wp/v2/sites/obsidiansixblogs.wordpress.com/posts";

const WP_IMAGE_HOST = /^https?:\/\/[^/]*(\.wordpress\.com|\.wp\.com)\//i;

/**
 * Images from the old WordPress.com blog are full-size PNGs (several MB).
 * WordPress.com resizes on its CDN when asked, so request only the size we show.
 */
export function wpSized(url: string, resize: string): string {
  if (!WP_IMAGE_HOST.test(url)) return url;
  const bare = url.split("?")[0] ?? url;
  // Photon (i0.wp.com) is WordPress's image CDN: it resizes, compresses and serves WebP to
  // browsers that accept it. Plain blog-domain upload URLs ignore resize parameters.
  const photon = /^https?:\/\/i\d\.wp\.com\//i.test(bare) ? bare : bare.replace(/^https?:\/\//i, "https://i0.wp.com/");
  return `${photon}?${resize}&quality=80&strip=all`;
}

/**
 * Cover image URL plus its size when we know it: Unsplash covers are requested at
 * 1200x630 and old WordPress covers are cropped to 1200x630 on WordPress's CDN.
 */
export function coverImage(path?: string): { url: string; width?: number; height?: number } {
  const url = mediaUrl(path);
  if (!url) return { url: "" };
  if (WP_IMAGE_HOST.test(url)) return { url: wpSized(url, "resize=1200,630"), width: 1200, height: 630 };
  if (/images\.unsplash\.com\/.*[?&]w=1200&h=630/.test(url)) return { url, width: 1200, height: 630 };
  return { url };
}

/** Shrinks old WordPress images inside post bodies and lets them load lazily. */
export function optimizeBodyImages(html: string): string {
  return html.replace(/<img\b([^>]*?)\bsrc="([^"]+)"([^>]*?)\s*\/?>/gi, (_m, before, src, after) => {
    if (WP_IMAGE_HOST.test(src)) {
      // WordPress adds srcset/sizes pointing at the full-size originals; browsers prefer those over src.
      const strip = (a: string) => a.replace(/\s(?:srcset|sizes|data-orig-file|data-large-file)="[^"]*"/gi, "");
      before = strip(before);
      after = strip(after);
    }
    const attrs = `${before}${after}`;
    const lazy = /\bloading=/i.test(attrs) ? "" : ' loading="lazy" decoding="async"';
    return `<img${before}src="${wpSized(src, "w=800")}"${after}${lazy} />`;
  });
}

/** Turns "/uploads/x.jpg" from the CMS into a full URL. */
export function mediaUrl(path?: string): string {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#039;": "'", "&#39;": "'",
  "&nbsp;": " ", "&#8217;": "’", "&#8216;": "‘", "&#8220;": "“", "&#8221;": "”",
  "&#8211;": "–", "&#8212;": "—", "&#8230;": "…", "&hellip;": "…",
};

export function stripHtml(html?: string): string {
  return (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[#a-z0-9]+;/gi, (m) => ENTITIES[m] ?? m)
    .replace(/\[…\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function trimTo(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

async function getJson<T>(url: string, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate }, signal: AbortSignal.timeout(5000) });
    if (!res.ok && res.status !== 404) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/* ---------------- WordPress fallback ---------------- */

type WpPost = {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  jetpack_featured_media_url?: string;
  _embedded?: { "wp:featuredmedia"?: { source_url?: string; alt_text?: string }[] };
};

function fromWordPress(p: WpPost): CmsPost {
  const media = p._embedded?.["wp:featuredmedia"]?.[0];
  const title = stripHtml(p.title.rendered);
  const words = stripHtml(p.content.rendered).split(" ").filter(Boolean).length;
  return {
    title,
    slug: p.slug,
    excerpt: trimTo(stripHtml(p.excerpt.rendered), 220),
    content: p.content.rendered,
    coverImage: p.jetpack_featured_media_url || media?.source_url || "",
    coverImageAlt: media?.alt_text || title,
    author: "Obsidian Six",
    publishedAt: p.date,
    updatedAt: p.modified,
    wordCount: words,
    readingTime: Math.max(1, Math.round(words / 220)),
  };
}

/* ---------------- Public helpers ---------------- */

/** Every live post, newest first. */
export async function getAllPosts(limit = 100): Promise<CmsPost[]> {
  const cms = await getJson<{ success: boolean; data: CmsPost[] }>(`${API_BASE}/api/blogs?limit=${limit}`);
  if (cms?.success && Array.isArray(cms.data) && cms.data.length > 0) return cms.data;

  const wp = await getJson<WpPost[]>(`${WP_API}?per_page=${Math.min(limit, 100)}&_embed`, 3600);
  return Array.isArray(wp) ? wp.map(fromWordPress) : [];
}

export type PostLookup = { post: CmsPost } | { redirect: string } | null;

/** One post by slug, or a redirect when the slug was renamed in the CMS. */
export async function getPost(slug: string): Promise<PostLookup> {
  const cms = await getJson<{ success: boolean; data?: CmsPost; redirect?: string }>(
    `${API_BASE}/api/blogs/slug/${encodeURIComponent(slug)}`
  );
  if (cms?.success && cms.redirect) return { redirect: cms.redirect };
  if (cms?.success && cms.data) return { post: cms.data };

  const wp = await getJson<WpPost[]>(`${WP_API}?slug=${encodeURIComponent(slug)}&_embed`, 3600);
  if (Array.isArray(wp) && wp[0]) return { post: fromWordPress(wp[0]) };
  return null;
}

/* ---------------- Card adapter ---------------- */

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Shape used by the existing BlogCard component (WordPress-style fields). */
export function toCardPost(p: CmsPost, index = 0) {
  return {
    id: index,
    slug: p.slug,
    date: p.publishedAt || p.updatedAt || new Date().toISOString(),
    title: { rendered: escapeHtml(p.title) },
    excerpt: { rendered: escapeHtml(p.excerpt || "") },
    content: { rendered: "" },
    jetpack_featured_media_url: coverImage(p.coverImage).url || undefined,
    category: p.category || "",
    coverImageAlt: p.coverImageAlt || p.title,
  };
}
