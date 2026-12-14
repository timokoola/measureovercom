import { FORMATS, FORMAT_ORDER, seriesMates, type FormatId } from './catalog.ts';
import { esCopy } from './copy/es.ts';
import { svCopy } from './copy/sv.ts';
import {
  areaMm2,
  aspectLabel,
  formatNumber,
  formatPair,
  formatPx,
  type PageLocale,
} from './metrics.ts';

function labelOf(id: FormatId, locale: PageLocale): string {
  return (locale === 'es' ? esCopy : svCopy)[id].label;
}

function areaOf(id: FormatId): number {
  const spec = FORMATS[id];
  return areaMm2(spec.widthMm, spec.heightMm);
}

function nearestTool(id: FormatId): FormatId {
  const tools = FORMAT_ORDER.filter((candidate) => FORMATS[candidate].toolPaper);
  return tools.reduce((best, candidate) =>
    Math.abs(areaOf(candidate) - areaOf(id)) < Math.abs(areaOf(best) - areaOf(id)) ? candidate : best
  );
}

function sideWord(delta: number, locale: PageLocale, axis: 'w' | 'h'): string {
  const same = Math.abs(delta) < 0.05;
  if (locale === 'es') {
    if (same) return axis === 'w' ? 'el mismo ancho' : 'el mismo alto';
    const n = formatNumber(Math.abs(delta), locale);
    if (axis === 'w') return delta > 0 ? `${n} mm más de ancho` : `${n} mm menos de ancho`;
    return delta > 0 ? `${n} mm más de alto` : `${n} mm menos de alto`;
  }
  if (same) return axis === 'w' ? 'samma bredd' : 'samma höjd';
  const n = formatNumber(Math.abs(delta), locale);
  if (axis === 'w') return delta > 0 ? `${n} mm bredare` : `${n} mm smalare`;
  return delta > 0 ? `${n} mm högre` : `${n} mm lägre`;
}

function deltaSentence(id: FormatId, other: FormatId, locale: PageLocale): string {
  const a = FORMATS[id];
  const b = FORMATS[other];
  const dw = a.widthMm - b.widthMm;
  const dh = a.heightMm - b.heightMm;
  const mine = labelOf(id, locale);
  const theirs = labelOf(other, locale);
  const size = formatPair(b.widthMm, b.heightMm, locale, 'mm');
  const width = sideWord(dw, locale, 'w');
  const height = sideWord(dh, locale, 'h');
  if (locale === 'es') {
    return `Frente a ${theirs} (${size}), ${mine} tiene ${width} y ${height}.`;
  }
  return `Mot ${theirs} (${size}) är ${mine} ${width} och ${height}.`;
}

function foldSentences(id: FormatId, locale: PageLocale): string[] {
  const mates = seriesMates(id);
  if (!mates.length) return [];
  const index = mates.indexOf(id);
  const spec = FORMATS[id];
  const out: string[] = [];
  if (index > 0) {
    const larger = mates[index - 1];
    const largerLabel = labelOf(larger, locale);
    const largerSize = formatPair(FORMATS[larger].widthMm, FORMATS[larger].heightMm, locale, 'mm');
    out.push(
      locale === 'es'
        ? `Dos ${labelOf(id, locale)} unidos por el lado largo hacen un ${largerLabel} (${largerSize}).`
        : `Två ${labelOf(id, locale)} lagda längs långsidan blir ett ${largerLabel} (${largerSize}).`
    );
  }
  if (index >= 0 && index < mates.length - 1) {
    const smaller = mates[index + 1];
    const smallerSize = formatPair(FORMATS[smaller].widthMm, FORMATS[smaller].heightMm, locale, 'mm');
    out.push(
      locale === 'es'
        ? `Doblado por el lado largo, da un ${labelOf(smaller, locale)} (${smallerSize}): misma familia y mitad de superficie.`
        : `Vikt på långsidan ger det ett ${labelOf(smaller, locale)} (${smallerSize}): samma familj och halv yta.`
    );
  } else if (id === 'a6') {
    out.push(
      locale === 'es'
        ? 'El siguiente corte de la norma, el A7, mide 74 × 105 mm. Existe en ISO 216 y no es una hoja de oficina.'
        : 'Nästa snitt i standarden, A7, mäter 74 × 105 mm. Det finns i ISO 216 och är inget kontorsark.'
    );
  } else if (id === 'b5') {
    out.push(
      locale === 'es'
        ? 'El siguiente corte, el B6, mide 125 × 176 mm en la misma tabla. No tiene ficha propia.'
        : 'Nästa snitt, B6, mäter 125 × 176 mm i samma tabell. Det har ingen egen sida.'
    );
  } else if (index === 0) {
    out.push(
      locale === 'es'
        ? `No hay un ${spec.series === 'iso-a' ? 'A' : 'B'} más grande: este es el pliego de partida de la serie.`
        : `Det finns inget större ${spec.series === 'iso-a' ? 'A' : 'B'}: det här är seriens grundark.`
    );
  }
  return out;
}

function areaSentence(id: FormatId, locale: PageLocale): string {
  const spec = FORMATS[id];
  const mm2 = areaMm2(spec.widthMm, spec.heightMm);
  const rounded = Math.round(mm2);
  const shown = formatNumber(rounded, locale);
  if (id === 'a0') {
    return locale === 'es'
      ? `La superficie del pliego recortado es ${shown} mm², 51 mm² por debajo del metro cuadrado exacto que la norma define antes de redondear.`
      : `Det beskurna arkets yta är ${shown} mm², 51 mm² under den exakta kvadratmeter som standarden definierar före avrundningen.`;
  }
  if (id === 'b0') {
    return locale === 'es'
      ? `La superficie recortada es ${shown} mm², es decir 1,414 m².`
      : `Den beskurna ytan är ${shown} mm², alltså 1,414 m².`;
  }
  const cm2 = formatNumber(Math.round(mm2 / 100), locale);
  return locale === 'es'
    ? `La superficie es ${shown} mm² (${cm2} cm²).`
    : `Ytan är ${shown} mm² (${cm2} cm²).`;
}

function pixelSentence(id: FormatId, locale: PageLocale): string {
  const spec = FORMATS[id];
  const at = (dpi: 300 | 150 | 72) => formatPx(spec.widthMm, spec.heightMm, dpi, locale);
  return locale === 'es'
    ? `A 300 ppp son ${at(300)}; a 150 ppp, ${at(150)}; a 72 ppp, ${at(72)}. La cuenta es redondear milímetros ÷ 25,4 × ppp.`
    : `Vid 300 dpi blir det ${at(300)}; vid 150 dpi, ${at(150)}; vid 72 dpi, ${at(72)}. Räkningen är att avrunda millimeter ÷ 25,4 × dpi.`;
}

function dpiNote(id: FormatId, locale: PageLocale): string {
  const series = FORMATS[id].series;
  if (series === 'photo' || series === 'folio') {
    return locale === 'es'
      ? 'En una copia o un texto que se mira en la mano, 300 ppp es la resolución de partida. A 150 ppp se ve blanda, y 72 ppp es solo para la pantalla.'
      : 'På en kopia eller en text som ses i handen är 300 dpi utgångsläget. Vid 150 dpi blir den mjuk, och 72 dpi är bara för skärmen.';
  }
  if (id === 'a0' || id === 'a1' || id === 'b0' || id === 'b1') {
    return locale === 'es'
      ? 'A 300 ppp este pliego suele no caber en el lienzo del navegador. Para un póster que se ve de lejos, el taller acepta 150 ppp.'
      : 'Vid 300 dpi får det här arket oftast inte plats på webbläsarens duk. För en affisch som ses på avstånd tar verkstaden 150 dpi.';
  }
  if (series === 'poster' || id === 'b2' || id === 'b3') {
    return locale === 'es'
      ? 'En un póster que se ve de pie, 150 ppp suele bastar. Reserva 300 ppp para el texto pequeño o el detalle que se mira de cerca.'
      : 'På en affisch som ses stående räcker 150 dpi oftast. Spara 300 dpi till liten text eller detalj som ses på nära håll.';
  }
  return locale === 'es'
    ? 'Para un dibujo o un documento que se lee de cerca, 300 ppp es el archivo de impresión. 72 ppp solo sirve para verlo en pantalla.'
    : 'För en teckning eller ett dokument som läses på nära håll är 300 dpi tryckfilen. 72 dpi duger bara för att se den på skärmen.';
}

function toolSentence(id: FormatId, locale: PageLocale): string {
  const spec = FORMATS[id];
  if (spec.toolPaper) {
    return locale === 'es'
      ? 'MeasureOver mide una foto contra esta hoja. Ábrelo con el tamaño ya elegido y cada cruce de guías sale en milímetros sobre este papel.'
      : 'MeasureOver mäter en bild mot det här arket. Öppna verktyget med storleken redan vald, så anges varje korsning i millimeter på det här pappret.';
  }
  const near = nearestTool(id);
  const nearSize = formatPair(FORMATS[near].widthMm, FORMATS[near].heightMm, locale, 'mm');
  return locale === 'es'
    ? `La herramienta no tiene este formato. Por superficie, la hoja más cercana de las que sí mide es ${labelOf(near, locale)} (${nearSize}), y no es un recambio: los milímetros no coinciden.`
    : `Verktyget har inte det här formatet. Närmast i yta, bland arken det faktiskt mäter mot, är ${labelOf(near, locale)} (${nearSize}), och det är inte en ersättning: millimeterna stämmer inte.`;
}

function aspectSentence(id: FormatId, locale: PageLocale): string {
  const spec = FORMATS[id];
  const ratio = aspectLabel(spec.widthMm, spec.heightMm, locale);
  const iso = spec.series === 'iso-a' || spec.series === 'iso-b';
  if (locale === 'es') {
    return iso
      ? `La proporción del pliego recortado es ${ratio}. La serie se diseña como 1:√2; el cociente de la tabla es el de los milímetros ya redondeados, y por eso no siempre sale 1,41.`
      : `La proporción es ${ratio}.`;
  }
  return iso
    ? `Det beskurna arkets proportion är ${ratio}. Serien är ritad som 1:√2; tabellens kvot är de redan avrundade millimetrarnas, och därför blir det inte alltid 1,41.`
    : `Proportionen är ${ratio}.`;
}

/** Factual neighbour, fold and pixel lines. Numbers come from the catalog, not from the prose. */
export function comparisonLines(id: FormatId, locale: PageLocale): string[] {
  const spec = FORMATS[id];
  const lines = [aspectSentence(id, locale), areaSentence(id, locale), ...foldSentences(id, locale)];
  if (id !== 'folio') {
    for (const other of spec.related.slice(0, 2)) {
      lines.push(deltaSentence(id, other, locale));
    }
  }
  lines.push(pixelSentence(id, locale), dpiNote(id, locale), toolSentence(id, locale));
  return lines;
}
