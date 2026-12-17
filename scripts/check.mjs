import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';

const read = file => readFile('dist/' + file, 'utf8');
const pages = [...(await read('sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.equal(new Set(pages).size, 6);
assert.ok(!pages.some(path => path.includes('guide')));
assert.match(await read('robots.txt'), /Sitemap: https?:\/\/.*\/sitemap.xml/);
for (const path of pages) {
  const html = await read(path.slice(1) + 'index.html');
  const lang = path.startsWith('/en/') ? 'en' : 'fr';
  assert.ok(html.includes('<html lang="' + lang + '"'));
  assert.ok(html.includes('<h1'));
  assert.ok(html.includes('share-' + lang + '.jpg'));
  await access('dist/share-' + lang + '.jpg');
  for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
    if (!href.startsWith('/assets/') && href.endsWith('/')) assert.ok(pages.includes(href), href);
  }
  if (path !== '/' && path !== '/en/') continue;
  assert.ok(!html.includes('/guide/'));
  const hero = html.split('id="top"')[1].split('</section>')[0];
  assert.ok(hero.includes(lang === 'fr' ? '100 % gratuit' : '100% free'));
  assert.ok(!html.includes('href="#how-to-start"'));
  assert.match(hero, /href="https:\/\/discord\.com\/oauth2\/authorize/);
  assert.ok(html.indexOf('id="how-to-start"') < html.indexOf('id="features"'));
  const steps = html.split('id="how-to-start"')[1].split('</section>')[0].split('<li>').slice(1);
  assert.equal(steps.length, 3);
  assert.match(steps[0], /href="https:\/\/discord\.com\/oauth2\/authorize/);
  for (const step of steps.slice(1)) assert.doesNotMatch(step, /<(a|button)\b/);
  const features = html.split('id="features"')[1].split('</section>')[0];
  const [highlights, rest] = features.split('id="more-features"');
  assert.equal((highlights.match(/class="feature premium-card"/g) || []).length, 6);
  assert.equal((rest.match(/class="feature premium-card"/g) || []).length, 7);
  assert.ok(rest.includes('hidden=""'));
  assert.ok(rest.indexOf('aria-controls="more-features"') > rest.lastIndexOf('</article>'));
  const detailIds = block => [...block.matchAll(/data-topic="([^"]+)"/g)].map(m => m[1]).sort();
  const expected = ['config', 'moderation', 'questions', 'scores'];
  assert.deepEqual(detailIds(features), expected);
  assert.deepEqual(detailIds(html.split('id="commands"')[1].split('</section>')[0]), expected);
  assert.ok(highlights.includes(lang === 'fr' ? 'En savoir plus' : 'Learn more'));
  assert.ok(html.includes(lang === 'fr' ? 'comprendre comment fonctionne le bot' : 'learn how the bot works'));
  assert.ok(html.includes(lang === 'fr' ? 'et bien plus encore' : 'and more'));
  const names = lang === 'fr'
    ? ['aide', 'classement', 'soutenir', 'voir_reponses', 'questions_perso', 'gestion_classement', 'listban', 'langue']
    : ['help', 'leaderboard', 'support', 'view_responses', 'custom_questions', 'manage_leaderboard', 'banlist', 'language'];
  const commandList = html.split('id="commands"')[1].split('</section>')[0];
  const commands = [...commandList.matchAll(/<code>(.*?)<\/code>/g)]
    .flatMap(([, text]) => [...text.matchAll(/\/(\w+)/g)].map(([, name]) => name));
  assert.deepEqual(commands.sort(), [...names, 'config', 'test_question', 'ban', 'unban'].sort());
  assert.ok(highlights.includes(lang === 'fr' ? 'Configurez un salon, les horaires' : 'Set the quiz channel, schedule'));
  assert.ok(highlights.includes(lang === 'fr' ? 'personnalisez les récompenses' : 'customize rewards'));
  assert.doesNotMatch(features, /data-feature="(results|schedule)"/);
  const titles = [...features.matchAll(/<h3>(.*?)<\/h3>/g)].map(([, title]) => title);
  assert.equal(new Set(titles).size, 13);
  assert.deepEqual(titles.slice(3, 6), lang === 'fr'
    ? ['Classement et récompenses', 'Gestion du classement', 'Rôle à mentionner']
    : ['Leaderboard and rewards', 'Leaderboard settings', 'Role mentions']);
  for (const text of ['+600', '+3000', '5/5', '/1181626669795119105/vote', 'oauth2/authorize?client_id=1181626669795119105']) {
    assert.ok(html.includes(text), text);
  }
  assert.equal((html.match(/class="new-label"/g) || []).length, 3);
}
console.log('Verified six static pages, legal links, language variants, stats, invitations and votes.');
