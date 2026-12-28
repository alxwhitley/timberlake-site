import type { APIRoute } from 'astro';

const routes = import.meta.glob('./*.astro');

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set the production site URL before generating the sitemap.');
  const pages = Object.keys(routes)
    .map(path => path.slice(2, -6))
    .filter(slug => slug !== 'thank-you')
    .map(slug => slug === 'index' ? '/' : `/${slug}`)
    .sort();
  const entries = pages.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
