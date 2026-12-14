/**
 * Confirms the built Spanish and Swedish pages, their JSON-LD and the sitemap
 * are real UTF-8. Fails on mojibake, on HTML character entities standing in for
 * ñ/á/å/ä/ö, and on a charset meta that is not the first thing in <head>.
 *
 * Run after `npm run build`: node scripts/check-utf8.ts
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ES_CHARS = ['ñ', 'á', 'é', 'í', 'ó', 'ú', '¿', '¡'] as const;
const SV_CHARS = ['å', 'ä', 'ö'] as const;
const CANARY = 'tamaño píxeles ¿cuánto? ¡folio! mått på för';
const MOJIBAKE = ['Ã±', 'Ã¡', 'Ã©', 'Ã­', 'Ã³', 'Ãº', 'Ã¥', 'Ã¤', 'Ã¶', 'Â¿', 'Â¡', 'ï¿½'];
const ENTITIES = ['&ntilde;', '&aacute;', '&eacute;', '&iacute;', '&oacute;', '&uacute;', '&aring;', '&auml;', '&ouml;', '&#241;', '&#191;', '&#161;'];

const errors: string[] = [];

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function decode(buf: Buffer, file: string): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch (err) {
    errors.push(`${file} is not valid UTF-8: ${err instanceof Error ? err.message : err}`);
    return '';
  }
}

function titleOf(html: string): string {
  return html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
}

function headOf(html: string): string {
  return html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
}

function jsonLdBlocks(html: string): string[] {
  return [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(
    (match) => match[1]
  );
}

const htmlFiles = walk(DIST).filter((file) => file.endsWith('.html'));
const esHtml = htmlFiles.filter((file) => file.includes(`${join('dist', 'es')}`));
const svHtml = htmlFiles.filter((file) => file.includes(`${join('dist', 'sv')}`));
const esTitles: string[] = [];
const svTitles: string[] = [];
const esLd: string[] = [];
const svLd: string[] = [];

if (esHtml.length < 20) errors.push(`expected the Spanish pages in dist/es, found ${esHtml.length} html files`);
if (svHtml.length < 20) errors.push(`expected the Swedish pages in dist/sv, found ${svHtml.length} html files`);

for (const file of htmlFiles) {
  const text = decode(readFileSync(file), file);
  if (!text) continue;
  for (const bad of MOJIBAKE) {
    if (text.includes(bad)) errors.push(`${file} contains mojibake ${bad}`);
  }
  const localized = file.includes(`${join('dist', 'es')}`) || file.includes(`${join('dist', 'sv')}`);
  if (!localized) continue;
  for (const entity of ENTITIES) {
    if (text.includes(entity)) errors.push(`${file} uses HTML entity ${entity} instead of the character`);
  }
  const head = headOf(text);
  const first = head.replace(/^\s+/, '').slice(0, 24).toLowerCase();
  if (!first.startsWith('<meta charset="utf-8"')) {
    errors.push(`${file} charset is not the first head element (starts ${JSON.stringify(first)})`);
  }
  const lang = text.match(/<html[^>]*\slang="([^"]+)"/i)?.[1];
  const expected = file.includes(`${join('dist', 'es')}`) ? 'es-ES' : 'sv-SE';
  if (lang !== expected) errors.push(`${file} html lang is ${lang ?? 'missing'}, expected ${expected}`);
  const og = text.match(/<meta[^>]*property="og:locale"[^>]*content="([^"]+)"/i)?.[1];
  const expectedOg = expected === 'es-ES' ? 'es_ES' : 'sv_SE';
  if (og !== expectedOg) errors.push(`${file} og:locale is ${og ?? 'missing'}`);
  const title = titleOf(text);
  if (file.includes(`${join('dist', 'es')}`)) esTitles.push(title);
  else svTitles.push(title);
  const blocks = jsonLdBlocks(text);
  const joined = blocks.join('\n');
  if (file.includes(`${join('dist', 'es')}`)) esLd.push(joined);
  else svLd.push(joined);
  for (const block of blocks) {
    try {
      JSON.parse(block);
    } catch (err) {
      errors.push(`${file} JSON-LD does not parse: ${err instanceof Error ? err.message : err}`);
    }
  }
  if (!joined.includes('"@type":"WebPage"') && !joined.includes('"@type": "WebPage"')) {
    errors.push(`${file} JSON-LD has no WebPage`);
  }
  if (!joined.includes('FAQPage')) errors.push(`${file} JSON-LD has no FAQPage`);
  if (!joined.includes('BreadcrumbList')) errors.push(`${file} JSON-LD has no BreadcrumbList`);
}

const esTitleText = esTitles.join('\n');
const svTitleText = svTitles.join('\n');
const esLdText = esLd.join('\n');
const svLdText = svLd.join('\n');
for (const ch of ES_CHARS) {
  if (!esTitleText.includes(ch)) errors.push(`Spanish <title> elements never contain ${ch}`);
  if (!esLdText.includes(ch)) errors.push(`Spanish JSON-LD never contains ${ch}`);
}
for (const ch of SV_CHARS) {
  if (!svTitleText.includes(ch)) errors.push(`Swedish <title> elements never contain ${ch}`);
  if (!svLdText.includes(ch)) errors.push(`Swedish JSON-LD never contains ${ch}`);
}

const sitemaps = walk(DIST).filter((file) => /sitemap.*\.xml$/.test(file));
if (!sitemaps.length) errors.push('no sitemap xml in dist');
let canaryFound = false;
for (const file of sitemaps) {
  const text = decode(readFileSync(file), file);
  if (!text.includes('encoding="UTF-8"') && !text.includes("encoding='UTF-8'")) {
    errors.push(`${file} is not declared as UTF-8`);
  }
  for (const bad of MOJIBAKE) {
    if (text.includes(bad)) errors.push(`${file} contains mojibake ${bad}`);
  }
  if (text.includes(CANARY)) canaryFound = true;
}
if (!canaryFound) errors.push('sitemap is missing the UTF-8 canary with ñ, á, ¿, ¡, å, ä and ö');

const urlset = sitemaps.map((file) => decode(readFileSync(file), file)).join('\n');
for (const path of ['/es/tamano/', '/sv/storlek/', '/es/tamano/a4/', '/sv/storlek/a4/', '/es/tamano/50x70/', '/sv/storlek/50x70/']) {
  if (!urlset.includes(`https://measureover.com${path}`)) errors.push(`sitemap is missing ${path}`);
}

if (errors.length) {
  console.error(`\n${errors.length} UTF-8 error(s):`);
  for (const error of errors) console.error(`  ✗ ${error}`);
  process.exit(1);
}

console.log(`\n✓ UTF-8 ok (${esHtml.length} es, ${svHtml.length} sv, ${sitemaps.length} sitemap files)\n`);
