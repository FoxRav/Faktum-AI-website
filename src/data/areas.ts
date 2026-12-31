/** Areas of the "Julkinen raha" section. Every wellbeing services county is listed; other areas are shown once they have a story. */
export type AreaKind = 'county' | 'city' | 'europe';

export interface Area {
  slug: string;
  name: string;
  kind: AreaKind;
  /** Overrides the default path, so that published addresses keep working. */
  path?: string;
  note?: string;
  /** City only: slug of the wellbeing services county it belongs to. Its stories are listed there too. */
  county?: string;
}

const counties = [
  'Etelä-Karjala', 'Etelä-Pohjanmaa', 'Etelä-Savo', 'Itä-Uusimaa', 'Kainuu', 'Kanta-Häme', 'Keski-Pohjanmaa', 'Keski-Suomi', 'Keski-Uusimaa',
  'Kymenlaakso', 'Lappi', 'Länsi-Uusimaa', 'Pirkanmaa', 'Pohjanmaa', 'Pohjois-Karjala', 'Pohjois-Pohjanmaa', 'Pohjois-Savo', 'Päijät-Häme',
  'Satakunta', 'Vantaa ja Kerava', 'Varsinais-Suomi',
];

const slugify = (name: string) => name.toLowerCase().replaceAll('ä', 'a').replaceAll('ö', 'o').replaceAll(' ', '-');

export const AREAS: Area[] = [
  ...counties.map((name): Area => ({
    slug: slugify(name),
    name,
    kind: 'county',
    ...(name === 'Varsinais-Suomi' && { path: '/varha/', note: 'Varha' }),
  })),
  { slug: 'lapua', name: 'Lapua', kind: 'city', county: 'etela-pohjanmaa' },
  { slug: 'eurooppa', name: 'Eurooppa', kind: 'europe' },
];

/** A county covers its own stories and those of its cities. */
export const covers = (area: string, storyArea: string) => area === storyArea || getArea(storyArea).county === area;

export const areaPath = (area: Area) => area.path ?? `/julkinen-raha/${area.slug}/`;

export function getArea(slug: string): Area {
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) throw new Error(`Unknown area: ${slug}`);
  return area;
}
