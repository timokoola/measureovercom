import { PAPER_SIZES } from '../../utils/paperSizes.ts';
import type { PaperSize } from '../../types/index.ts';

/**
 * Every paper, poster and photo format the Spanish and Swedish reference pages
 * describe. One typed list so the English pages can later read the same numbers.
 *
 * Millimetres are the source of truth. Centimetres, inches and pixels are
 * derived (see metrics.ts) and never stored a second time.
 *
 * A and US sheets that the tool already measures come from PAPER_SIZES, so this
 * catalog cannot drift from the app. B-series values are the trimmed sizes in
 * ISO 216:2007 Table 2. Poster and photo sizes are exact centimetre trade sizes
 * (not ISO). Folio is several conventions, listed separately — not averaged.
 */

export const FORMAT_IDS = [
  'a0',
  'a1',
  'a2',
  'a3',
  'a4',
  'a5',
  'a6',
  'b0',
  'b1',
  'b2',
  'b3',
  'b4',
  'b5',
  'letter',
  'legal',
  'tabloid',
  '30x40',
  '40x50',
  '50x70',
  '70x100',
  '61x91',
  '9x13',
  '10x15',
  '13x18',
  '15x20',
  '18x24',
  '20x30',
  'folio',
] as const;

export type FormatId = (typeof FORMAT_IDS)[number];

export type Series = 'iso-a' | 'iso-b' | 'na' | 'poster' | 'photo' | 'folio';

export interface LabeledSize {
  /** Stable key for localized captions. */
  key: 'primary' | 'everyday' | 'traditional' | 'shop' | 'driver';
  widthMm: number;
  heightMm: number;
}

export interface FormatSpec {
  id: FormatId;
  series: Series;
  /** Portrait sheet the page leads with. Folio leads with the traditional size. */
  widthMm: number;
  heightMm: number;
  /**
   * Further named sizes shown on the same page. Used for folio, where one word
   * covers several real sheets. Empty for everything else.
   */
  also: LabeledSize[];
  /** ISO halving index: 0 is the largest sheet in that series. */
  isoStep?: number;
  /** Slug under /paper-sizes/ when an English page already exists. */
  englishSlug?: string;
  /** Query param the measuring tool understands. Absent means the tool cannot select it. */
  toolPaper?: PaperSize;
  slugs: { es: string; sv: string };
  related: FormatId[];
}

const a = (id: PaperSize): { widthMm: number; heightMm: number } => ({
  widthMm: PAPER_SIZES[id].width,
  heightMm: PAPER_SIZES[id].height,
});

/** 1 inch = 25.4 mm exactly. US and driver sizes are defined in inches. */
const inches = (widthIn: number, heightIn: number): { widthMm: number; heightMm: number } => ({
  widthMm: widthIn * 25.4,
  heightMm: heightIn * 25.4,
});

const cm = (widthCm: number, heightCm: number): { widthMm: number; heightMm: number } => ({
  widthMm: widthCm * 10,
  heightMm: heightCm * 10,
});

function spec(
  id: FormatId,
  series: Series,
  size: { widthMm: number; heightMm: number },
  extra: Omit<FormatSpec, 'id' | 'series' | 'widthMm' | 'heightMm' | 'also'> & {
    also?: LabeledSize[];
  }
): FormatSpec {
  return {
    id,
    series,
    widthMm: size.widthMm,
    heightMm: size.heightMm,
    also: extra.also ?? [],
    isoStep: extra.isoStep,
    englishSlug: extra.englishSlug,
    toolPaper: extra.toolPaper,
    slugs: extra.slugs,
    related: extra.related,
  };
}

export const FORMATS: Record<FormatId, FormatSpec> = {
  a0: spec('a0', 'iso-a', a('a0'), {
    isoStep: 0,
    englishSlug: 'a0',
    toolPaper: 'a0',
    slugs: { es: 'a0', sv: 'a0' },
    related: ['a1', 'b0', '70x100'],
  }),
  a1: spec('a1', 'iso-a', a('a1'), {
    isoStep: 1,
    englishSlug: 'a1',
    toolPaper: 'a1',
    slugs: { es: 'a1', sv: 'a1' },
    related: ['a0', 'a2', '61x91', 'b1'],
  }),
  a2: spec('a2', 'iso-a', a('a2'), {
    isoStep: 2,
    englishSlug: 'a2',
    toolPaper: 'a2',
    slugs: { es: 'a2', sv: 'a2' },
    related: ['a1', 'a3', '50x70', '40x50'],
  }),
  a3: spec('a3', 'iso-a', a('a3'), {
    isoStep: 3,
    englishSlug: 'a3',
    toolPaper: 'a3',
    slugs: { es: 'a3', sv: 'a3' },
    related: ['a4', 'a2', '30x40', 'tabloid', 'b4'],
  }),
  a4: spec('a4', 'iso-a', a('a4'), {
    isoStep: 4,
    englishSlug: 'a4',
    toolPaper: 'a4',
    slugs: { es: 'a4', sv: 'a4' },
    related: ['a3', 'a5', 'letter', 'folio', '20x30'],
  }),
  a5: spec('a5', 'iso-a', a('a5'), {
    isoStep: 5,
    englishSlug: 'a5',
    toolPaper: 'a5',
    slugs: { es: 'a5', sv: 'a5' },
    related: ['a4', 'a6', 'b5', '15x20'],
  }),
  a6: spec('a6', 'iso-a', a('a6'), {
    isoStep: 6,
    englishSlug: 'a6',
    toolPaper: 'a6',
    slugs: { es: 'a6', sv: 'a6' },
    related: ['a5', '10x15', '9x13'],
  }),
  b0: spec('b0', 'iso-b', { widthMm: 1000, heightMm: 1414 }, {
    isoStep: 0,
    slugs: { es: 'b0', sv: 'b0' },
    related: ['a0', 'b1', '70x100'],
  }),
  b1: spec('b1', 'iso-b', { widthMm: 707, heightMm: 1000 }, {
    isoStep: 1,
    slugs: { es: 'b1', sv: 'b1' },
    related: ['b0', 'b2', '70x100', 'a1'],
  }),
  b2: spec('b2', 'iso-b', { widthMm: 500, heightMm: 707 }, {
    isoStep: 2,
    slugs: { es: 'b2', sv: 'b2' },
    related: ['b1', 'b3', '50x70', 'a2'],
  }),
  b3: spec('b3', 'iso-b', { widthMm: 353, heightMm: 500 }, {
    isoStep: 3,
    slugs: { es: 'b3', sv: 'b3' },
    related: ['b2', 'b4', 'a3', 'a2'],
  }),
  b4: spec('b4', 'iso-b', { widthMm: 250, heightMm: 353 }, {
    isoStep: 4,
    slugs: { es: 'b4', sv: 'b4' },
    related: ['b3', 'b5', 'a4', 'a3'],
  }),
  b5: spec('b5', 'iso-b', { widthMm: 176, heightMm: 250 }, {
    isoStep: 5,
    slugs: { es: 'b5', sv: 'b5' },
    related: ['b4', 'a5', 'a4', '18x24'],
  }),
  letter: spec('letter', 'na', a('us-letter'), {
    englishSlug: 'us-letter',
    toolPaper: 'us-letter',
    slugs: { es: 'carta', sv: 'us-letter' },
    related: ['a4', 'legal', 'folio', 'tabloid'],
  }),
  legal: spec('legal', 'na', a('us-legal'), {
    englishSlug: 'us-legal',
    toolPaper: 'us-legal',
    slugs: { es: 'us-legal', sv: 'us-legal' },
    related: ['letter', 'tabloid', 'a3', 'folio'],
  }),
  tabloid: spec('tabloid', 'na', a('us-tabloid'), {
    englishSlug: 'us-tabloid',
    toolPaper: 'us-tabloid',
    slugs: { es: 'tabloide', sv: 'us-tabloid' },
    related: ['a3', 'legal', 'letter', '30x40'],
  }),
  '30x40': spec('30x40', 'poster', cm(30, 40), {
    slugs: { es: '30x40', sv: '30x40' },
    related: ['40x50', 'a3', '20x30', 'a4'],
  }),
  '40x50': spec('40x50', 'poster', cm(40, 50), {
    slugs: { es: '40x50', sv: '40x50' },
    related: ['30x40', '50x70', 'a2', 'a3'],
  }),
  '50x70': spec('50x70', 'poster', cm(50, 70), {
    slugs: { es: '50x70', sv: '50x70' },
    related: ['40x50', '70x100', 'b2', 'a2', '61x91'],
  }),
  '70x100': spec('70x100', 'poster', cm(70, 100), {
    slugs: { es: '70x100', sv: '70x100' },
    related: ['50x70', 'b1', 'a1', '61x91'],
  }),
  '61x91': spec('61x91', 'poster', cm(61, 91), {
    slugs: { es: '61x91', sv: '61x91' },
    related: ['50x70', '70x100', 'a1', 'b1'],
  }),
  '9x13': spec('9x13', 'photo', cm(9, 13), {
    slugs: { es: '9x13', sv: '9x13' },
    related: ['10x15', 'a6', '13x18'],
  }),
  '10x15': spec('10x15', 'photo', cm(10, 15), {
    slugs: { es: '10x15', sv: '10x15' },
    related: ['9x13', '13x18', '20x30', 'a6'],
  }),
  '13x18': spec('13x18', 'photo', cm(13, 18), {
    slugs: { es: '13x18', sv: '13x18' },
    related: ['10x15', '15x20', '18x24', '9x13'],
  }),
  '15x20': spec('15x20', 'photo', cm(15, 20), {
    slugs: { es: '15x20', sv: '15x20' },
    related: ['13x18', '18x24', 'a5', '10x15'],
  }),
  '18x24': spec('18x24', 'photo', cm(18, 24), {
    slugs: { es: '18x24', sv: '18x24' },
    related: ['15x20', '20x30', '13x18', 'b5'],
  }),
  '20x30': spec('20x30', 'photo', cm(20, 30), {
    slugs: { es: '20x30', sv: '20x30' },
    related: ['10x15', '18x24', 'a4', '30x40'],
  }),
  folio: spec('folio', 'folio', { widthMm: 215, heightMm: 315 }, {
    slugs: { es: 'folio', sv: 'folio' },
    related: ['a4', 'letter', 'legal'],
    also: [
      { key: 'everyday', ...a('a4') },
      { key: 'shop', ...cm(22, 32) },
      { key: 'driver', ...inches(8.5, 13) },
    ],
  }),
};

export const HUB_GROUPS: { series: Series; ids: FormatId[] }[] = [
  { series: 'iso-a', ids: ['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6'] },
  { series: 'iso-b', ids: ['b0', 'b1', 'b2', 'b3', 'b4', 'b5'] },
  { series: 'na', ids: ['letter', 'legal', 'tabloid'] },
  { series: 'poster', ids: ['30x40', '40x50', '50x70', '70x100', '61x91'] },
  { series: 'photo', ids: ['9x13', '10x15', '13x18', '15x20', '18x24', '20x30'] },
  { series: 'folio', ids: ['folio'] },
];

export const FORMAT_ORDER: FormatId[] = HUB_GROUPS.flatMap((group) => group.ids);

const ISO_A_ORDER: FormatId[] = ['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6'];
const ISO_B_ORDER: FormatId[] = ['b0', 'b1', 'b2', 'b3', 'b4', 'b5'];

export function formatById(id: FormatId): FormatSpec {
  return FORMATS[id];
}

export function seriesMates(id: FormatId): FormatId[] {
  const specRow = FORMATS[id];
  if (specRow.series === 'iso-a') return ISO_A_ORDER;
  if (specRow.series === 'iso-b') return ISO_B_ORDER;
  return [];
}

export function idBySlug(locale: 'es' | 'sv', slug: string): FormatId | undefined {
  return FORMAT_ORDER.find((id) => FORMATS[id].slugs[locale] === slug);
}

export function idByEnglishSlug(slug: string): FormatId | undefined {
  return FORMAT_ORDER.find((id) => FORMATS[id].englishSlug === slug);
}

export function assertCatalogCoversAllIds(): void {
  const seen = new Set(FORMAT_ORDER);
  for (const id of FORMAT_IDS) {
    if (!seen.has(id)) throw new Error(`FORMAT_ORDER is missing ${id}`);
    if (FORMATS[id].id !== id) throw new Error(`FORMATS[${id}].id mismatch`);
  }
  if (seen.size !== FORMAT_IDS.length) throw new Error('duplicate format id in FORMAT_ORDER');
}
