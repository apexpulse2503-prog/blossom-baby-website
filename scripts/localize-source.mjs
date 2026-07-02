import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import ts from 'typescript';

const root = process.cwd();
const sourceRoots = ['src/components', 'src/pages', 'src/legal', 'src/routes/navigation.ts'];
const ignored = new Set(['className', 'id', 'href', 'to', 'src', 'value', 'key', 'style']);
const translatedAttributes = new Set([
  'alt', 'placeholder', 'title', 'aria-label', 'eyebrow', 'description', 'label', 'highlight',
]);
const translatedProperties = new Set([
  'label', 'title', 'description', 'detail', 'category', 'stream', 'phase', 'highlight', 'tag',
  'q', 'a', 'quote', 'role', 'location', 'weeks', 'note', 'heading', 'body', 'eyebrow',
  'nativeName', 'siteName', 'defaultTitle', 'defaultDescription',
]);
const technicalProperties = new Set([
  'id', 'href', 'to', 'src', 'value', 'key', 'color', 'bg', 'light', 'text', 'image', 'avatar',
  'status', 'delay', 'top', 'left', 'right', 'border', 'count', 'rating', 'share', 'cagr', 'year',
  'abbr',
]);

function collectFiles(target) {
  const full = path.join(root, target);
  if (fs.statSync(full).isFile()) return [full];
  return fs.readdirSync(full, { withFileTypes: true }).flatMap((entry) => {
    const item = path.join(full, entry.name);
    return entry.isDirectory() ? collectFiles(path.relative(root, item)) : /\.(tsx|ts)$/.test(entry.name) ? [item] : [];
  });
}

const files = sourceRoots.flatMap(collectFiles).filter((file) => !file.includes('/localization/') && !file.includes('/translations/'));
const existingCatalogPath = path.join(root, 'src/translations/en/messages.ts');
const existingSource = fs.existsSync(existingCatalogPath) ? fs.readFileSync(existingCatalogPath, 'utf8') : '';
const existingJson = existingSource.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
const catalog = existingJson ? JSON.parse(existingJson) : {};

function human(value) {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (!clean || clean.length < 2) return false;
  if (/^(rgba?|hsla?|linear-gradient|radial-gradient|var)\s*\(/i.test(clean)) return false;
  if (/^(glass|shadow(?:-[\w-]+)?|(?:[a-z]+:)*(?:bg|text|border|ring|from|via|to|p[trblxy]?|m[trblxy]?|w|h|min-w|max-w|min-h|max-h|gap|grid|flex|items|justify|rounded|font|leading|tracking|opacity|transition|duration|ease|translate|scale|rotate|z|top|right|bottom|left|inset|overflow|object|cursor|pointer-events)-)/i.test(clean)) return false;
  if (/^--[a-z0-9-]+$/i.test(clean)) return false;
  if (/^(https?:|\/|#|[A-Z]{2}|[a-z-]+$)/.test(clean)) return false;
  if (/^(bg-|text-|from-|to-|via-|grid|flex|hover:|focus:|sm:|md:|lg:|xl:)/.test(clean)) return false;
  return /[A-Za-zА-Яа-я]/.test(clean);
}

function keyFor(value) {
  const clean = value.replace(/\s+/g, ' ').trim();
  const hash = crypto.createHash('sha1').update(clean).digest('hex').slice(0, 10);
  const slug = clean.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '').slice(0, 42);
  const key = `content.${slug || 'text'}.${hash}`;
  catalog[key] = clean;
  return key;
}

function trCall(value) {
  return ts.factory.createCallExpression(ts.factory.createIdentifier('tr'), undefined, [
    ts.factory.createStringLiteral(keyFor(value)),
  ]);
}

function transformFile(file) {
  const sourceText = fs.readFileSync(file, 'utf8');
  const source = ts.createSourceFile(file, sourceText, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  let changed = false;

  const transformer = (context) => {
    const visit = (node) => {
      if (ts.isJsxText(node) && human(node.text)) {
        changed = true;
        return ts.factory.createJsxExpression(undefined, trCall(node.text));
      }

      if (ts.isJsxAttribute(node) && translatedAttributes.has(node.name.text) && node.initializer && ts.isStringLiteral(node.initializer) && human(node.initializer.text)) {
        changed = true;
        return ts.factory.updateJsxAttribute(
          node,
          node.name,
          ts.factory.createJsxExpression(undefined, trCall(node.initializer.text)),
        );
      }

      if (
        ts.isPropertyAssignment(node) &&
        ts.isIdentifier(node.name) &&
        !technicalProperties.has(node.name.text) &&
        (translatedProperties.has(node.name.text) || human(node.initializer?.text ?? '')) &&
        ts.isStringLiteral(node.initializer) &&
        human(node.initializer.text)
      ) {
        changed = true;
        return ts.factory.updatePropertyAssignment(node, node.name, trCall(node.initializer.text));
      }

      if (
        ts.isVariableDeclaration(node) &&
        node.initializer &&
        ts.isStringLiteral(node.initializer) &&
        human(node.initializer.text)
      ) {
        changed = true;
        return ts.factory.updateVariableDeclaration(
          node,
          node.name,
          node.exclamationToken,
          node.type,
          trCall(node.initializer.text),
        );
      }

      if (
        (ts.isConditionalExpression(node) || ts.isBinaryExpression(node)) &&
        node.getChildren().some((child) => ts.isStringLiteral(child) && human(child.text))
      ) {
        return ts.visitEachChild(node, (child) => {
          if (ts.isStringLiteral(child) && human(child.text)) {
            changed = true;
            return trCall(child.text);
          }
          return ts.visitNode(child, visit);
        }, context);
      }

      if (ts.isArrayLiteralExpression(node)) {
        const elements = node.elements.map((element) => {
          if (ts.isStringLiteral(element) && human(element.text)) {
            changed = true;
            return trCall(element.text);
          }
          return ts.visitNode(element, visit);
        });
        return ts.factory.updateArrayLiteralExpression(node, elements);
      }

      if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteral(node.expression) && human(node.expression.text)) {
        changed = true;
        return ts.factory.updateJsxExpression(node, node.dotDotDotToken, trCall(node.expression.text));
      }

      return ts.visitEachChild(node, visit, context);
    };
    return (node) => ts.visitNode(node, visit);
  };

  const result = ts.transform(source, [transformer]);
  let output = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed }).printFile(result.transformed[0]);
  result.dispose();

  if (changed && !output.includes("from '../localization/runtime'") && !output.includes("from '../../localization/runtime'")) {
    const relative = path.relative(path.dirname(file), path.join(root, 'src/localization/runtime')).replaceAll(path.sep, '/');
    const specifier = relative.startsWith('.') ? relative : `./${relative}`;
    output = `import { tr } from '${specifier}';\n${output}`;
  }

  if (changed) fs.writeFileSync(file, output);
}

for (const file of files) transformFile(file);

const output = `const messages: Record<string, string> = ${JSON.stringify(catalog, null, 2)};\nexport default messages;\n`;
fs.writeFileSync(path.join(root, 'src/translations/en/messages.ts'), output);
console.log(`Localized ${Object.keys(catalog).length} source strings across ${files.length} files.`);
