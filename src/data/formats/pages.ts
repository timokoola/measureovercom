import {
  FORMATS,
  HUB_GROUPS,
  type FormatId,
  type LabeledSize,
  type Series,
} from './catalog.ts';
import { esCopy, esHub } from './copy/es.ts';
import { svCopy, svHub } from './copy/sv.ts';
import type { Editorial, FaqCopy, HubCopy } from './editorial.ts';
import { comparisonLines } from './narrative.ts';
import {
  aspectLabel,
  formatNumber,
  formatPair,
  formatPx,
  type PageLocale,
} from './metrics.ts';
import {
  CONTENT_DATE,
  HUB_PATH,
  SITE,
  formatAlternates,
  hubAlternates,
  pathFor,
  type HreflangLink,
} from './paths.ts';

export interface SizeTable {
  caption: string;
  rows: { label: string; value: string }[];
}

export interface RelatedCard {
  href: string;
  label: string;
  detail: string;
}

export interface FormatView {
  id: FormatId;
  locale: PageLocale;
  htmlLang: 'es-ES' | 'sv-SE';
  ogLocale: 'es_ES' | 'sv_SE';
  slug: string;
  path: string;
  h1: string;
  title: string;
  description: string;
  summary: string;
  lead: string[];
  uses: string[];
  watchout: string;
  faqs: FaqCopy[];
  comparisons: string[];
  tables: SizeTable[];
  related: RelatedCard[];
  hubPath: string;
  hubLabel: string;
  toolHref: string | null;
  alternates: HreflangLink[];
  lastModified: string;
  updatedLabel: string;
  provenance: string;
  crumbs: { name: string; path: string }[];
  headings: {
    measures: string;
    compare: string;
    uses: string;
    watchout: string;
    faq: string;
    related: string;
    all: string;
    tool: string;
    toolGeneric: string;
    updated: string;
    language: string;
  };
  switcher: { label: string; href?: string; current: boolean }[];
}

export interface HubGroupView {
  title: string;
  blurb: string;
  cards: RelatedCard[];
}

export interface HubView {
  locale: PageLocale;
  htmlLang: 'es-ES' | 'sv-SE';
  ogLocale: 'es_ES' | 'sv_SE';
  path: string;
  h1: string;
  title: string;
  description: string;
  intro: string[];
  groups: HubGroupView[];
  faqs: FaqCopy[];
  alternates: HreflangLink[];
  lastModified: string;
  updatedLabel: string;
  crumbs: { name: string; path: string }[];
  headings: FormatView['headings'];
  switcher: FormatView['switcher'];
}

interface Chrome {
  htmlLang: 'es-ES' | 'sv-SE';
  ogLocale: 'es_ES' | 'sv_SE';
  hubLabel: string;
  updatedLabel: string;
  updated: string;
  headings: FormatView['headings'];
  row: {
    mm: string;
    cm: string;
    inches: string;
    ratio: string;
    px300: string;
    px150: string;
    px72: string;
    area: string;
  };
  sizeCaption: Record<LabeledSize['key'] | 'primary', string>;
  provenance: Record<Series, string>;
  areaUnit: string;
}

const esChrome: Chrome = {
  htmlLang: 'es-ES',
  ogLocale: 'es_ES',
  hubLabel: 'Tamaños de papel',
  updatedLabel: '14 de diciembre de 2026',
  updated: 'Actualizado el',
  headings: {
    measures: 'Medidas',
    compare: 'Cómo se compara',
    uses: 'Para qué se usa',
    watchout: 'Qué conviene no confundir',
    faq: 'Preguntas',
    related: 'Tamaños cercanos',
    all: 'Todos los tamaños',
    tool: 'Medir una foto en este tamaño',
    toolGeneric: 'Abrir MeasureOver',
    updated: 'Actualizado el',
    language: 'Idioma',
  },
  row: {
    mm: 'Milímetros',
    cm: 'Centímetros',
    inches: 'Pulgadas',
    ratio: 'Proporción',
    px300: 'Píxeles a 300 ppp',
    px150: 'Píxeles a 150 ppp',
    px72: 'Píxeles a 72 ppp',
    area: 'Superficie',
  },
  sizeCaption: {
    primary: 'Medida de corte',
    everyday: 'Uso diario en España: es un A4',
    traditional: 'Folio tradicional, anterior a la norma',
    shop: 'Algunas imprentas lo anuncian así (22 × 32 cm)',
    driver: '«Folio» en muchos controladores (8,5 × 13 pulgadas)',
  },
  provenance: {
    'iso-a':
      'Lados en milímetros según ISO 216:2007, tamaños recortados. Centímetros, pulgadas y píxeles se calculan desde esa cifra, con 1 pulgada = 25,4 mm.',
    'iso-b':
      'Lados en milímetros según la tabla de la serie B en ISO 216:2007. No son un redondeo de los pósteres de 50×70 o 70×100.',
    na: 'Definidos en pulgadas. Los milímetros son pulgadas × 25,4, sin redondear el resultado.',
    poster:
      'Tamaño de comercio en centímetros exactos, el de los marcos. No es un formato ISO. Pulgadas y píxeles salen de esos milímetros.',
    photo:
      'Tamaño de laboratorio en centímetros exactos. No es el tamaño en pulgadas de nombre parecido.',
    folio:
      'Cuatro convenciones distintas. Solo el A4 de la papelería pertenece a ISO 216. Las otras tres se citan porque el mismo nombre aparece en encargos, imprentas y controladores.',
  },
  areaUnit: 'mm²',
};

const svChrome: Chrome = {
  htmlLang: 'sv-SE',
  ogLocale: 'sv_SE',
  hubLabel: 'Pappersstorlekar',
  updatedLabel: '14 december 2026',
  updated: 'Uppdaterad',
  headings: {
    measures: 'Mått',
    compare: 'Så skiljer det sig',
    uses: 'Vad det används till',
    watchout: 'Det som är lätt att blanda ihop',
    faq: 'Frågor',
    related: 'Närliggande storlekar',
    all: 'Alla storlekar',
    tool: 'Mät ett foto mot den här storleken',
    toolGeneric: 'Öppna MeasureOver',
    updated: 'Uppdaterad',
    language: 'Språk',
  },
  row: {
    mm: 'Millimeter',
    cm: 'Centimeter',
    inches: 'Tum',
    ratio: 'Proportion',
    px300: 'Pixlar vid 300 dpi',
    px150: 'Pixlar vid 150 dpi',
    px72: 'Pixlar vid 72 dpi',
    area: 'Yta',
  },
  sizeCaption: {
    primary: 'Beskuret mått',
    everyday: 'Vardag i en spansk butik: ett A4',
    traditional: 'Äldre folio, från före standarden',
    shop: 'Vissa tryckerier annonserar det så (22 × 32 cm)',
    driver: 'Folio i många skrivare (8,5 × 13 tum)',
  },
  provenance: {
    'iso-a':
      'Sidor i millimeter enligt ISO 216:2007, beskurna mått. Centimeter, tum och pixlar räknas från den siffran, med 1 tum = 25,4 mm.',
    'iso-b':
      'Sidor i millimeter enligt B-seriens tabell i ISO 216:2007. De är inte en avrundning av affischerna 50×70 eller 70×100.',
    na: 'Definierade i tum. Millimeterna är tum × 25,4, utan att resultatet rundas.',
    poster:
      'Handelsmått i jämna centimeter, det ramarna säljs i. Inte ett ISO-format. Tum och pixlar räknas från de millimeterna.',
    photo:
      'Laboratoriets mått i jämna centimeter. Inte tumstorleken med liknande namn.',
    folio:
      'Fyra olika konventioner. Bara butikens A4 ingår i ISO 216. De andra tre står med för att samma ord dyker upp i beställningar, tryckerier och skrivare.',
  },
  areaUnit: 'mm²',
};

function chromeOf(locale: PageLocale): Chrome {
  return locale === 'es' ? esChrome : svChrome;
}

function copyOf(locale: PageLocale): Record<FormatId, Editorial> {
  return locale === 'es' ? esCopy : svCopy;
}

function hubCopyOf(locale: PageLocale): HubCopy {
  return locale === 'es' ? esHub : svHub;
}

function tableFor(size: { widthMm: number; heightMm: number }, caption: string, locale: PageLocale): SizeTable {
  const ui = chromeOf(locale);
  const area = Math.round(size.widthMm * size.heightMm);
  return {
    caption,
    rows: [
      { label: ui.row.mm, value: formatPair(size.widthMm, size.heightMm, locale, 'mm') },
      { label: ui.row.cm, value: formatPair(size.widthMm, size.heightMm, locale, 'cm') },
      { label: ui.row.inches, value: formatPair(size.widthMm, size.heightMm, locale, 'in') },
      { label: ui.row.ratio, value: aspectLabel(size.widthMm, size.heightMm, locale) },
      { label: ui.row.px300, value: formatPx(size.widthMm, size.heightMm, 300, locale) },
      { label: ui.row.px150, value: formatPx(size.widthMm, size.heightMm, 150, locale) },
      { label: ui.row.px72, value: formatPx(size.widthMm, size.heightMm, 72, locale) },
      { label: ui.row.area, value: `${formatNumber(area, locale)} ${ui.areaUnit}` },
    ],
  };
}

function tablesFor(id: FormatId, locale: PageLocale): SizeTable[] {
  const spec = FORMATS[id];
  const ui = chromeOf(locale);
  if (id === 'folio') {
    const everyday = spec.also.find((size) => size.key === 'everyday');
    const shop = spec.also.find((size) => size.key === 'shop');
    const driver = spec.also.find((size) => size.key === 'driver');
    if (!everyday || !shop || !driver) throw new Error('folio is missing a named size');
    return [
      tableFor(everyday, ui.sizeCaption.everyday, locale),
      tableFor({ widthMm: spec.widthMm, heightMm: spec.heightMm }, ui.sizeCaption.traditional, locale),
      tableFor(shop, ui.sizeCaption.shop, locale),
      tableFor(driver, ui.sizeCaption.driver, locale),
    ];
  }
  return [tableFor(spec, ui.sizeCaption.primary, locale)];
}

function switcherFor(locale: PageLocale, id?: FormatId): FormatView['switcher'] {
  const esHref = id ? pathFor('es', id) : HUB_PATH.es;
  const svHref = id ? pathFor('sv', id) : HUB_PATH.sv;
  const englishSlug = id ? FORMATS[id].englishSlug : undefined;
  const enHref = englishSlug ? `/paper-sizes/${englishSlug}/` : HUB_PATH.en;
  const enLabel = id && !englishSlug ? 'Paper sizes' : 'English';
  return [
    { label: 'Español', href: locale === 'es' ? undefined : esHref, current: locale === 'es' },
    { label: 'Svenska', href: locale === 'sv' ? undefined : svHref, current: locale === 'sv' },
    { label: enLabel, href: enHref, current: false },
  ];
}

export function formatView(locale: PageLocale, id: FormatId): FormatView {
  const spec = FORMATS[id];
  const copy = copyOf(locale)[id];
  const ui = chromeOf(locale);
  const path = pathFor(locale, id);
  return {
    id,
    locale,
    htmlLang: ui.htmlLang,
    ogLocale: ui.ogLocale,
    slug: spec.slugs[locale],
    path,
    h1: copy.h1,
    title: copy.title,
    description: copy.description,
    summary: copy.summary,
    lead: copy.lead,
    uses: copy.uses,
    watchout: copy.watchout,
    faqs: copy.faqs,
    comparisons: comparisonLines(id, locale),
    tables: tablesFor(id, locale),
    related: spec.related.map((other) => ({
      href: pathFor(locale, other),
      label: copyOf(locale)[other].label,
      detail: formatPair(FORMATS[other].widthMm, FORMATS[other].heightMm, locale, 'mm'),
    })),
    hubPath: HUB_PATH[locale],
    hubLabel: ui.hubLabel,
    toolHref: spec.toolPaper ? `/?paper=${spec.toolPaper}` : null,
    alternates: formatAlternates(id),
    lastModified: CONTENT_DATE,
    updatedLabel: ui.updatedLabel,
    provenance: ui.provenance[spec.series],
    crumbs: [
      { name: 'MeasureOver', path: '/' },
      { name: ui.hubLabel, path: HUB_PATH[locale] },
      { name: copy.h1, path },
    ],
    headings: ui.headings,
    switcher: switcherFor(locale, id),
  };
}

export function formatViews(locale: PageLocale): FormatView[] {
  return HUB_GROUPS.flatMap((group) => group.ids).map((id) => formatView(locale, id));
}

export function hubView(locale: PageLocale): HubView {
  const copy = hubCopyOf(locale);
  const ui = chromeOf(locale);
  const pages = copyOf(locale);
  return {
    locale,
    htmlLang: ui.htmlLang,
    ogLocale: ui.ogLocale,
    path: HUB_PATH[locale],
    h1: copy.h1,
    title: copy.title,
    description: copy.description,
    intro: copy.intro,
    groups: HUB_GROUPS.map((group) => ({
      title: copy.groups[group.series].title,
      blurb: copy.groups[group.series].blurb,
      cards: group.ids.map((id) => ({
        href: pathFor(locale, id),
        label: pages[id].h1,
        detail: `${pages[id].label} · ${formatPair(FORMATS[id].widthMm, FORMATS[id].heightMm, locale, 'mm')}`,
      })),
    })),
    faqs: copy.faqs,
    alternates: hubAlternates(),
    lastModified: CONTENT_DATE,
    updatedLabel: ui.updatedLabel,
    crumbs: [
      { name: 'MeasureOver', path: '/' },
      { name: ui.hubLabel, path: HUB_PATH[locale] },
    ],
    headings: ui.headings,
    switcher: switcherFor(locale),
  };
}

export function localizedLlms(locale: PageLocale): string {
  const hub = hubView(locale);
  const pages = formatViews(locale);
  const heading = locale === 'es' ? 'Tamaños de papel (español de España)' : 'Pappersstorlekar (svenska)';
  const lines = [
    `## ${heading}`,
    '',
    `- [${hub.h1}](${SITE}${hub.path}): ${hub.description}`,
    ...pages.map((page) => `- [${page.h1}](${SITE}${page.path}): ${page.summary}`),
  ];
  return lines.join('\n');
}

export function pagePlainText(view: FormatView): string {
  return [
    view.h1,
    view.summary,
    ...view.lead,
    ...view.uses,
    view.watchout,
    ...view.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...view.comparisons,
    ...view.tables.flatMap((table) => [table.caption, ...table.rows.map((row) => `${row.label} ${row.value}`)]),
    view.provenance,
  ].join(' ');
}

export { SITE };
