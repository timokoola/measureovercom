/**
 * Quality gate for the Spanish and Swedish paper-size pages.
 * Run from scripts/validate-content.ts so CI fails before a thin or
 * duplicated page can ship. Numbers are checked against the catalog.
 */
import { FORMATS, FORMAT_ORDER, assertCatalogCoversAllIds, type FormatId } from './catalog.ts';
import { esCopy, esHub } from './copy/es.ts';
import { svCopy, svHub } from './copy/sv.ts';
import type { Editorial, HubCopy } from './editorial.ts';
import { isValidSlug } from '../slugs.ts';
import { formatView, hubView, pagePlainText } from './pages.ts';
import { formatAlternates, hubAlternates, pathFor } from './paths.ts';
import type { PageLocale } from './metrics.ts';

export interface ContentIssue {
  level: 'error' | 'warning';
  message: string;
}

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function trigrams(text: string): Set<string> {
  const tokens = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1);
  const grams = new Set<string>();
  for (let i = 0; i < tokens.length - 2; i++) grams.add(`${tokens[i]} ${tokens[i + 1]} ${tokens[i + 2]}`);
  return grams;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let intersection = 0;
  for (const gram of a) if (b.has(gram)) intersection += 1;
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function copyOf(locale: PageLocale): Record<FormatId, Editorial> {
  return locale === 'es' ? esCopy : svCopy;
}

function hubOf(locale: PageLocale): HubCopy {
  return locale === 'es' ? esHub : svHub;
}

export function checkLocalizedContent(): ContentIssue[] {
  assertCatalogCoversAllIds();
  const issues: ContentIssue[] = [];

  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  const fingerprints = new Map<string, Set<string>>();

  for (const locale of ['es', 'sv'] as const) {
    const hub = hubOf(locale);
    const view = hubView(locale);
    considerMeta(issues, `${locale} hub`, hub.title, hub.description, titles, descriptions);
    if (words(hub.intro.join(' ')) < 80) {
      issues.push({ level: 'error', message: `${locale} hub intro is thin` });
    }
    if (view.faqs.length < 3) issues.push({ level: 'error', message: `${locale} hub needs 3 FAQs` });

    for (const id of FORMAT_ORDER) {
      const editorial = copyOf(locale)[id];
      const page = formatView(locale, id);
      const where = `${locale}/${id}`;
      considerMeta(issues, where, editorial.title, editorial.description, titles, descriptions);
      if (editorial.summary.length < 60) {
        issues.push({ level: 'error', message: `${where} summary is ${editorial.summary.length} chars` });
      }
      if (editorial.faqs.length < 3) issues.push({ level: 'error', message: `${where} needs 3 FAQs` });
      if (editorial.uses.length < 3) issues.push({ level: 'error', message: `${where} needs use cases` });
      if (!isValidSlug(FORMATS[id].slugs[locale])) {
        issues.push({ level: 'error', message: `${where} slug is not URL-safe` });
      }
      const prose = pagePlainText(page);
      const count = words(prose);
      if (count < 300) issues.push({ level: 'error', message: `${where} has ${count} words (minimum 300)` });
      if (prose.includes('#')) issues.push({ level: 'error', message: `${where} contains a hash` });
      const lead = editorial.lead.join(' ');
      if (id === 'folio') {
        for (const needle of ['210', '297', '215', '315']) {
          if (!lead.includes(needle)) issues.push({ level: 'error', message: `${where} lead omits ${needle}` });
        }
      } else {
        const width = String(Math.trunc(FORMATS[id].widthMm));
        const height = String(Math.trunc(FORMATS[id].heightMm));
        if (!lead.includes(width) || !lead.includes(height)) {
          issues.push({ level: 'error', message: `${where} lead omits ${width} × ${height}` });
        }
      }
      fingerprints.set(where, trigrams(prose));
    }
  }

  const esTitles = [esHub.title, ...FORMAT_ORDER.map((id) => esCopy[id].title)].join('\n');
  const svTitles = [svHub.title, ...FORMAT_ORDER.map((id) => svCopy[id].title)].join('\n');
  for (const ch of ['ñ', 'á', 'é', 'í', 'ó', 'ú', '¿', '¡']) {
    if (!esTitles.includes(ch)) issues.push({ level: 'error', message: `Spanish titles never use ${ch}` });
  }
  for (const ch of ['å', 'ä', 'ö']) {
    if (!svTitles.includes(ch)) issues.push({ level: 'error', message: `Swedish titles never use ${ch}` });
  }

  const seen = [...fingerprints.entries()];
  for (let i = 0; i < seen.length; i++) {
    for (let j = i + 1; j < seen.length; j++) {
      const [leftKey, left] = seen[i];
      const [rightKey, right] = seen[j];
      if (leftKey.slice(0, 2) !== rightKey.slice(0, 2)) continue;
      const score = jaccard(left, right);
      if (score > 0.8) {
        issues.push({
          level: 'error',
          message: `${leftKey} and ${rightKey} are ${Math.round(score * 100)}% similar`,
        });
      }
    }
  }

  for (const id of FORMAT_ORDER) {
    const inbound = FORMAT_ORDER.filter((other) => other !== id && FORMATS[other].related.includes(id));
    if (inbound.length < 1) issues.push({ level: 'error', message: `${id} is not linked from another format` });
    const alts = formatAlternates(id);
    const es = `https://measureover.com${pathFor('es', id)}`;
    const sv = `https://measureover.com${pathFor('sv', id)}`;
    if (!alts.some((alt) => alt.hreflang === 'es-ES' && alt.href === es)) {
      issues.push({ level: 'error', message: `${id} es hreflang is wrong` });
    }
    if (!alts.some((alt) => alt.hreflang === 'sv-SE' && alt.href === sv)) {
      issues.push({ level: 'error', message: `${id} sv hreflang is wrong` });
    }
    const en = FORMATS[id].englishSlug
      ? `https://measureover.com/paper-sizes/${FORMATS[id].englishSlug}/`
      : undefined;
    if (en) {
      if (!alts.some((alt) => alt.hreflang === 'en' && alt.href === en)) {
        issues.push({ level: 'error', message: `${id} en hreflang is wrong` });
      }
      if (!alts.some((alt) => alt.hreflang === 'x-default' && alt.href === en)) {
        issues.push({ level: 'error', message: `${id} x-default is wrong` });
      }
    } else if (alts.some((alt) => alt.hreflang === 'en' || alt.hreflang === 'x-default')) {
      issues.push({ level: 'error', message: `${id} points hreflang at a missing English page` });
    }
  }

  const hubLinks = hubAlternates();
  if (new Set(hubLinks.map((link) => link.hreflang)).size !== hubLinks.length) {
    issues.push({ level: 'error', message: 'hub hreflang codes are duplicated' });
  }

  return issues;
}

function considerMeta(
  issues: ContentIssue[],
  where: string,
  title: string,
  description: string,
  titles: Map<string, string>,
  descriptions: Map<string, string>
): void {
  if (title.length < 30 || title.length > 70) {
    issues.push({ level: 'error', message: `${where} title is ${title.length} chars: ${title}` });
  }
  if (description.length < 100 || description.length > 165) {
    issues.push({ level: 'error', message: `${where} description is ${description.length} chars: ${description}` });
  }
  const titleKey = title.toLowerCase();
  const descKey = description.toLowerCase();
  if (titles.has(titleKey)) {
    issues.push({ level: 'error', message: `${where} duplicates the title of ${titles.get(titleKey)}` });
  } else titles.set(titleKey, where);
  if (descriptions.has(descKey)) {
    issues.push({ level: 'error', message: `${where} duplicates the description of ${descriptions.get(descKey)}` });
  } else descriptions.set(descKey, where);
}
