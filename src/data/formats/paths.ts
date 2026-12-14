import {
  FORMATS,
  FORMAT_ORDER,
  idByEnglishSlug,
  idBySlug,
  type FormatId,
} from './catalog.ts';

export const SITE = 'https://measureover.com';
export const CONTENT_DATE = '2026-12-14';

export type HreflangLink = { hreflang: string; href: string };

export function pathFor(locale: 'es' | 'sv', id: FormatId): string {
  const slug = FORMATS[id].slugs[locale];
  return locale === 'es' ? `/es/tamano/${slug}/` : `/sv/storlek/${slug}/`;
}

export function englishPath(id: FormatId): string | undefined {
  const slug = FORMATS[id].englishSlug;
  return slug ? `/paper-sizes/${slug}/` : undefined;
}

export const HUB_PATH = {
  es: '/es/tamano/',
  sv: '/sv/storlek/',
  en: '/paper-sizes/',
} as const;

function abs(path: string): string {
  return new URL(path, SITE).href;
}

/** Same set for every version of a format, so the edges are reciprocal. */
export function formatAlternates(id: FormatId): HreflangLink[] {
  const es = abs(pathFor('es', id));
  const sv = abs(pathFor('sv', id));
  const enPath = englishPath(id);
  if (!enPath) {
    return [
      { hreflang: 'es-ES', href: es },
      { hreflang: 'sv-SE', href: sv },
    ];
  }
  const en = abs(enPath);
  return [
    { hreflang: 'en', href: en },
    { hreflang: 'es-ES', href: es },
    { hreflang: 'sv-SE', href: sv },
    { hreflang: 'x-default', href: en },
  ];
}

export function hubAlternates(): HreflangLink[] {
  const en = abs(HUB_PATH.en);
  return [
    { hreflang: 'en', href: en },
    { hreflang: 'es-ES', href: abs(HUB_PATH.es) },
    { hreflang: 'sv-SE', href: abs(HUB_PATH.sv) },
    { hreflang: 'x-default', href: en },
  ];
}

function normalize(pathname: string): string {
  if (pathname === '/') return pathname;
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/** Hreflang for a built URL, or undefined when the page has no translation set. */
export function alternatesForPath(pathname: string): HreflangLink[] | undefined {
  const path = normalize(pathname);
  if (path === HUB_PATH.en || path === HUB_PATH.es || path === HUB_PATH.sv) return hubAlternates();

  const es = path.match(/^\/es\/tamano\/([^/]+)\/$/);
  if (es) {
    const id = idBySlug('es', es[1]);
    return id ? formatAlternates(id) : undefined;
  }
  const sv = path.match(/^\/sv\/storlek\/([^/]+)\/$/);
  if (sv) {
    const id = idBySlug('sv', sv[1]);
    return id ? formatAlternates(id) : undefined;
  }
  const en = path.match(/^\/paper-sizes\/([^/]+)\/$/);
  if (en) {
    const id = idByEnglishSlug(en[1]);
    return id ? formatAlternates(id) : undefined;
  }
  return undefined;
}

export function lastmodForPath(pathname: string): string | undefined {
  const path = normalize(pathname);
  if (path.startsWith('/es/tamano/') || path.startsWith('/sv/storlek/')) return CONTENT_DATE;
  return undefined;
}

export function allLocalizedPaths(): string[] {
  const pages = FORMAT_ORDER.flatMap((id) => [pathFor('es', id), pathFor('sv', id)]);
  return [HUB_PATH.es, HUB_PATH.sv, ...pages];
}
