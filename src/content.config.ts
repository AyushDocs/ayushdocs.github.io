import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import type { Loader } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

// Blog posts are written on dev.to and fetched at build time (no server, no
// API key; the public Articles API needs no auth). Set DEVTO_USERNAME to
// mirror a different account. If the fetch fails, the build still succeeds
// with an empty blog. A daily scheduled rebuild publishes new posts.
const DEVTO_USERNAME = process.env.DEVTO_USERNAME ?? 'ayushdocs';
const DEVTO_API_BASE = 'https://dev.to/api';

interface DevToArticle {
  id: number;
  title: string;
  slug?: string;
  description?: string;
  cover_image?: string | null;
  tag_list?: string;
  tags?: string[];
  published_at?: string;
  edited_at?: string | null;
  url?: string;
  canonical_url?: string;
  body_markdown?: string;
  body_html?: string;
  user?: { name?: string };
}

async function fetchJson<T>(url: string, timeoutMs = 15000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${url}`);
    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

const stripFrontmatter = (markdown: string) => markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');

const devtoLoader: Loader = {
  name: 'devto-blog',
  async load({ store, logger }) {
    try {
      const listed: DevToArticle[] = [];
      for (let page = 1; ; page++) {
        const batch = await fetchJson<DevToArticle[]>(
          `${DEVTO_API_BASE}/articles?username=${encodeURIComponent(DEVTO_USERNAME)}&per_page=100&page=${page}`
        );
        if (!Array.isArray(batch) || batch.length === 0) break;
        listed.push(...batch);
        if (batch.length < 100) break;
      }

      const seen = new Set<string>();
      for (const article of listed) {
        // The list endpoint omits the body; fetch the full article for its markdown.
        const full = await fetchJson<DevToArticle>(`${DEVTO_API_BASE}/articles/${article.id}`);
        let id = full.slug || String(full.id);
        if (seen.has(id)) id = `${id}-${full.id}`;
        seen.add(id);

        const tags =
          full.tags ??
          (full.tag_list
            ? full.tag_list
                .split(',')
                .map((tag) => tag.trim())
                .filter(Boolean)
            : undefined);

        store.set({
          id,
          data: {
            title: full.title,
            publishDate: full.published_at ? new Date(full.published_at) : undefined,
            updateDate: full.edited_at ? new Date(full.edited_at) : undefined,
            excerpt: full.description || undefined,
            image: full.cover_image || undefined,
            tags: tags?.length ? tags : undefined,
            author: full.user?.name,
            metadata: {
              // The dev.to URL stays canonical: that is where the post is published.
              canonical: (full.canonical_url || full.url) as string | undefined,
              description: full.description || undefined,
            },
          },
          body: stripFrontmatter(full.body_markdown || full.body_html || ''),
        });
      }

      logger.info(`dev.to: loaded ${listed.length} article(s) for @${DEVTO_USERNAME}`);
    } catch (error) {
      logger.warn(
        `dev.to fetch failed (${error instanceof Error ? error.message : String(error)}); building with an empty blog.`
      );
    }
  },
};

const postCollection = defineCollection({
  loader: devtoLoader,
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    /** Alternative text for the cover image. Leave empty for decorative stock photos. */
    imageAlt: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

export const collections = {
  post: postCollection,
};
