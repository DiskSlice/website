// The sitemap: every page.
import { SITE } from "../site";

const PAGES = ["/", "/features/", "/download/", "/faq/", "/privacy/", "/terms/", "/legal/"];

export function GET() {
  const urls = PAGES.map((loc) => `  <url><loc>${SITE}${loc}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
