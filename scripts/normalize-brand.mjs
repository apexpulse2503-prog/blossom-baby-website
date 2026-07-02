import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const translationsDirectory = path.join(root, 'src/translations');
const locales = fs.readdirSync(translationsDirectory, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((locale) => fs.existsSync(path.join(translationsDirectory, locale, 'messages.ts')));

const leiaVariants = [
  /Леєю/g,
  /Леей/g,
  /Лею/g,
  /Леї/g,
  /Леи/g,
  /Лее/g,
  /Лея/g,
  /\bLeii\b/g,
  /Leią/g,
  /Leię/g,
  /Leiaą/g,
  /Leiaę/g,
  /Leiae/g,
  /\bLei\b/g,
  /\bleia\b/gi,
];

for (const locale of locales) {
  const file = path.join(root, `src/translations/${locale}/messages.ts`);
  const source = fs.readFileSync(file, 'utf8');
  const json = source.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
  if (!json) continue;
  const messages = JSON.parse(json);
  if (Object.keys(messages).length === 0) continue;

  messages['brand.blossom'] = 'Blossom';
  messages['brand.baby'] = 'Baby';
  messages['content.blossom.baby.17ba9a214f'] = 'Blossom Baby';

  for (const [key, value] of Object.entries(messages)) {
    messages[key] = leiaVariants.reduce(
      (result, pattern) => result.replace(pattern, 'Leia'),
      value,
    );
  }

  const appendBrandKeys = [
    'seo.routes.healthcare.title',
    'seo.routes.community.title',
    'seo.routes.advertisers.title',
    'seo.routes.investors.title',
    'seo.routes.knowledge.title',
    'seo.routes.notFound.title',
    'seo.routes.leia.title',
    'seo.routes.leia-videos.title',
    'seo.routes.leia-shorts.title',
    'seo.routes.leia-podcast.title',
    'seo.routes.leia-articles.title',
    'seo.routes.ask-leia.title',
    'seo.routes.about-leia.title',
    'seo.routes.leia-story.title',
  ];
  appendBrandKeys.forEach((key) => {
    if (!messages[key]) return;
    const [base] = messages[key].split('|');
    messages[key] = `${base.trim()} | Blossom Baby`;
  });
  [
    'legal.privacy.seo.title',
    'legal.terms.seo.title',
    'legal.cookies.seo.title',
    'legal.gdpr.seo.title',
    'legal.healthcare-disclaimer.seo.title',
    'legal.advertising-policy.seo.title',
  ].forEach((key) => {
    if (!messages[key]) return;
    const [base] = messages[key].split('|');
    messages[key] = `${base.trim()} | Blossom Baby`;
  });
  if (messages['seo.routes.contact.title']) {
    const [, suffix = ''] = messages['seo.routes.contact.title'].split('|');
    messages['seo.routes.contact.title'] =
      `${messages['content.contact.b37456c453']} Blossom Baby${suffix ? ` | ${suffix.trim()}` : ''}`;
  }
  if (messages['seo.routes.blog.title']) {
    const [, suffix = ''] = messages['seo.routes.blog.title'].split('|');
    messages['seo.routes.blog.title'] =
      `Blossom Baby Blog${suffix ? ` | ${suffix.trim()}` : ''}`;
  }

  fs.writeFileSync(
    file,
    `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`,
  );
}
