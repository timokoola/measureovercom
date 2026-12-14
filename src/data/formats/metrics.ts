/**
 * Derived measurements. Millimetres in the catalog are authoritative; every
 * centimetre, inch and pixel figure on the pages comes from these functions.
 *
 * Pixels use the same rounding as the measuring tool: round(mm / 25.4 × dpi).
 * 300 dpi is print, 150 dpi is the usual large-poster file, 72 dpi is screen.
 */

export const MM_PER_INCH = 25.4;
export const DPI_STEPS = [300, 150, 72] as const;
export type Dpi = (typeof DPI_STEPS)[number];

export type PageLocale = 'es' | 'sv';
export type IntlLocale = 'es-ES' | 'sv-SE';

export const INTL_LOCALE: Record<PageLocale, IntlLocale> = {
  es: 'es-ES',
  sv: 'sv-SE',
};

export function pixelsAt(mm: number, dpi: Dpi): number {
  return Math.round((mm / MM_PER_INCH) * dpi);
}

/** Fraction digits that don't invent precision: integers stay integers. */
function fractionDigits(n: number): number {
  if (Number.isInteger(n)) return 0;
  const tenths = Math.round(n * 10);
  if (Math.abs(n * 10 - tenths) < 1e-9) return 1;
  return 2;
}

export function formatNumber(n: number, locale: PageLocale, digits = fractionDigits(n)): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: true,
  }).format(n);
}

export function formatMm(mm: number, locale: PageLocale): string {
  return formatNumber(mm, locale);
}

export function formatCm(mm: number, locale: PageLocale): string {
  return formatNumber(mm / 10, locale);
}

export function formatIn(mm: number, locale: PageLocale): string {
  const inches = Math.round((mm / MM_PER_INCH) * 100) / 100;
  return formatNumber(inches, locale);
}

export function formatPair(
  widthMm: number,
  heightMm: number,
  locale: PageLocale,
  unit: 'mm' | 'cm' | 'in'
): string {
  const fmt = unit === 'mm' ? formatMm : unit === 'cm' ? formatCm : formatIn;
  const suffix = unit === 'mm' ? 'mm' : unit === 'cm' ? 'cm' : locale === 'es' ? 'pulgadas' : 'tum';
  return `${fmt(widthMm, locale)} × ${fmt(heightMm, locale)} ${suffix}`;
}

export function formatPx(widthMm: number, heightMm: number, dpi: Dpi, locale: PageLocale): string {
  return `${formatNumber(pixelsAt(widthMm, dpi), locale)} × ${formatNumber(pixelsAt(heightMm, dpi), locale)} px`;
}

export function areaMm2(widthMm: number, heightMm: number): number {
  return widthMm * heightMm;
}

/** Greatest common divisor for integer millimetre sides. */
export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

/**
 * A readable aspect. Exact integer ratios (2:3, 3:4, 4:5, 5:7) are shown as
 * such. ISO sheets are the rounded millimetre sizes, so they are quoted as
 * 1:n rather than pretending the trimmed sheet is exactly √2.
 */
export function aspectLabel(widthMm: number, heightMm: number, locale: PageLocale): string {
  const w = Math.round(widthMm);
  const h = Math.round(heightMm);
  if (w > 0 && h > 0 && Number.isInteger(widthMm) && Number.isInteger(heightMm)) {
    const g = gcd(w, h);
    const rw = w / g;
    const rh = h / g;
    // Skip bulky ratios such as 61:91 or 70:99; those read better as 1:n.
    if (rw <= 12 && rh <= 12) return `${formatNumber(rw, locale)}:${formatNumber(rh, locale)}`;
  }
  const ratio = heightMm / widthMm;
  return `1:${formatNumber(Math.round(ratio * 100) / 100, locale)}`;
}

export function signedMm(deltaMm: number, locale: PageLocale): string {
  const abs = formatMm(Math.abs(deltaMm), locale);
  if (Math.abs(deltaMm) < 0.05) return locale === 'es' ? 'el mismo' : 'samma';
  return `${abs} mm`;
}
