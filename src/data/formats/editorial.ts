/** Hand-written page copy. Numbers in the tables are computed; this text is the local part. */

export interface FaqCopy {
  q: string;
  a: string;
}

export interface Editorial {
  /** Short name used in comparisons and related cards: "A4", "30×40 cm". */
  label: string;
  h1: string;
  /** Full document title, including the brand. 30–70 characters. */
  title: string;
  /** Meta description. 100–165 characters. */
  description: string;
  /** Hub card and llms.txt line. */
  summary: string;
  lead: string[];
  uses: string[];
  /** The mix-up that actually costs a reprint. */
  watchout: string;
  faqs: FaqCopy[];
}

export interface HubCopy {
  title: string;
  description: string;
  h1: string;
  intro: string[];
  groups: Record<'iso-a' | 'iso-b' | 'na' | 'poster' | 'photo' | 'folio', { title: string; blurb: string }>;
  faqs: FaqCopy[];
}
