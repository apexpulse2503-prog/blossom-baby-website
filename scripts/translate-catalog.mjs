import fs from 'node:fs';
import path from 'node:path';
import { loadLocaleRegistry } from './registry.mjs';

const root = process.cwd();
const sourceText = fs.readFileSync(path.join(root, 'src/translations/en/messages.ts'), 'utf8');
const jsonText = sourceText.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
if (!jsonText) throw new Error('Could not parse English catalog');
const english = JSON.parse(jsonText);
const entries = Object.entries(english);

const targets = Object.fromEntries(
  loadLocaleRegistry(root)
    .filter(({ code }) => code !== 'en')
    .map(({ code, htmlLang }) => [code, htmlLang]),
);

const separator = '\n[[[BLOSSOM_TRANSLATION_SEPARATOR]]]\n';
const batchSize = 40;

async function translateBatch(values, to) {
  const input = values.join(separator);
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const url = new URL('https://translate.googleapis.com/translate_a/single');
      url.searchParams.set('client', 'gtx');
      url.searchParams.set('sl', 'en');
      url.searchParams.set('tl', to);
      url.searchParams.set('dt', 't');
      url.searchParams.set('q', input);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Translation request failed: ${response.status}`);
      const payload = await response.json();
      const text = payload[0].map((part) => part[0]).join('');
      const translated = text.split(/\s*\[\[\[BLOSSOM_TRANSLATION_SEPARATOR\]\]\]\s*/);
      if (translated.length === values.length) return translated;
    } catch (error) {
      if (attempt === 4) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
  throw new Error(`Translation batch failed for ${to}`);
}

for (const [locale, target] of Object.entries(targets)) {
  const directory = path.join(root, `src/translations/${locale}`);
  const messageFile = path.join(directory, 'messages.ts');
  fs.mkdirSync(directory, { recursive: true });
  const checkpointFile = path.join(directory, 'messages.checkpoint.json');
  const existingMessageSource = fs.existsSync(messageFile) ? fs.readFileSync(messageFile, 'utf8') : '';
  const existingMessageJson = existingMessageSource.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
  const messages = fs.existsSync(checkpointFile)
    ? JSON.parse(fs.readFileSync(checkpointFile, 'utf8'))
    : existingMessageJson
      ? JSON.parse(existingMessageJson)
      : {};
  Object.keys(messages).forEach((key) => {
    if (!(key in english)) delete messages[key];
  });
  const missingEntries = entries.filter(([key]) => !messages[key]);

  for (let index = 0; index < missingEntries.length; index += batchSize) {
    const batch = missingEntries.slice(index, index + batchSize);
    const translated = await translateBatch(batch.map(([, value]) => value), target);
    batch.forEach(([key], offset) => {
      messages[key] = translated[offset];
    });
    fs.writeFileSync(checkpointFile, JSON.stringify(messages));
    console.log(`${locale}: ${Math.min(index + batchSize, missingEntries.length)}/${missingEntries.length} missing`);
    await new Promise((resolve) => setTimeout(resolve, 450));
  }

  fs.writeFileSync(
    messageFile,
    `const messages: Record<string, string> = ${JSON.stringify(messages, null, 2)};\nexport default messages;\n`,
  );
  fs.rmSync(checkpointFile, { force: true });
  console.log(`${locale}: ${Object.keys(messages).length}/${entries.length} total`);
}
