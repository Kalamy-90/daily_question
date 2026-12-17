import React from 'react';
import { renderToString } from 'react-dom/server';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import AppRouter, { routes } from '../src/Router';

const origin = new URL(process.env.SITE_URL || process.env.URL || 'https://daily-question.netlify.app').origin;
const template = await readFile('dist/index.html', 'utf8');
for (const { path, page, title, description } of routes) {
  const lang = path.startsWith('/en/') ? 'en' : 'fr';
  const alternates = routes.filter(r => r.page === page).map(r =>
    `<link rel="alternate" hreflang="${r.path.startsWith('/en/') ? 'en' : 'fr'}" href="${origin}${r.path}">`).join('\n');
  const html = template
    .replace('lang="fr"', 'lang="' + lang + '"')
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>
    <link rel="canonical" href="${origin}${path}">
    ${alternates}
    <meta property="og:url" content="${origin}${path}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${origin}/share-${lang}.jpg">
    <meta name="twitter:card" content="summary_large_image">`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}">`)
    .replace('<div id="root"></div>', () => '<div id="root">' + renderToString(<AppRouter path={path} />) + '</div>');
  await mkdir('dist' + path, { recursive: true });
  await writeFile('dist' + path + 'index.html', html);
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => '  <url><loc>' + origin + r.path + '</loc></url>').join('\n')}
</urlset>\n`);
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
