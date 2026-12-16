// The sitemap: every page, with the date it last changed.
import { SITE, LATEST_DATE } from "../site";

/**
 * Each page and when its content last changed (yyyy-mm-dd). The pages that
 * show the version, the downloads or the features change with each release;
 * date the others by hand when their text changes.
 */
const PAGES: [string, string][] = [
  ["/", LATEST_DATE],
  ["/features/", LATEST_DATE],
  ["/download/", LATEST_DATE],
  ["/faq/", LATEST_DATE],
  ["/privacy/", "2026-12-15"],
  ["/terms/", "2026-12-15"],
  ["/legal/", "2026-12-15"],
];

export function GET() {
  const urls = PAGES.map(([loc, mod]) => `  <url><loc>${SITE}${loc}</loc><lastmod>${mod}</lastmod></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
