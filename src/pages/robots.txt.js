export const GET = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site))}\n`);
