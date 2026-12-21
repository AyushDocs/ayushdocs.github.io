import { SITE } from 'astrowind:config';

// The @astrojs/sitemap integration emits sitemap-index.xml (pointing at
// sitemap-0.xml). Many tools and validators guess /sitemap.xml first, so
// serve the same sitemap index there as well.
export async function GET() {
  const sitemapUrl = new URL('/sitemap-0.xml', SITE.site).toString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${sitemapUrl}</loc></sitemap></sitemapindex>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
