/**
 * Zentrale Konfigurations- und Stammdaten der Musikschule HAUS DER KÜNSTE.
 * Bewusst als strukturierte Datei angelegt, damit alle Angaben später
 * nahtlos über ein CMS (z. B. Pages CMS, Decap CMS oder Kirby) gepflegt werden können.
 */

export const siteConfig = {
  name: 'Musikschule HAUS DER KÜNSTE',
  shortName: 'HAUS DER KÜNSTE',
  claim: 'mit Freude musizieren',
  url: 'https://www.hdk-wangen.de',
  leadership: 'Katja Füting und Bernd Striegl',
  legalOwner: 'Katja Füting',
  address: {
    street: 'Ravensburger Straße 40',
    zip: '88239',
    city: 'Wangen im Allgäu',
    secondLocation: '88267 Vogt',
  },
  contact: {
    phoneDisplay: '07522-913439',
    phoneHref: 'tel:+497522913439',
    email: 'kontakt@hdk-wangen.de',
    officeHours: 'Telefonisch in der Regel Mo – Fr 9:00 – 12:00 Uhr (außer in den Schulferien)',
  },
  downloads: {
    schuljahresplan: {
      title: 'Schuljahresplan 2026/2027',
      label: 'Schuljahresplan des Haus der Künste 2026/2027 (PDF)',
      href: '/downloads/schuljahresplan-2026-2027.pdf',
      meta: 'PDF-Dokument',
    },
    musikZeitkarte: {
      title: 'Flyer Musik-Zeitkarte',
      label: 'Flyer Musik-Zeitkarte (PDF, Stand 2025)',
      href: '/downloads/flyer-musik-zeitkarte-2025.pdf',
      meta: 'PDF-Dokument',
    },
  },
  partners: [
    {
      name: 'Bundesverband der Freien Musikschulen (bdfm)',
      href: 'https://www.freie-musikschulen.de',
      image: '/images/partner-bdfm.png',
      alt: 'Mitglied im Bundesverband der Freien Musikschulen (bdfm)',
    },
    {
      name: 'Autorisierter Veeh-Partner',
      href: 'https://www.veeh-harfe.de',
      image: '/images/partner-veeh.jpg',
      alt: 'Autorisierter Veeh-Harfen-Partner',
    },
  ],
  footerVideos: [
    {
      id: 'U4_HSefTkKo',
      title: 'Musikschule HAUS DER KÜNSTE – Einblick in unseren Unterricht',
      caption: 'Klangbeispiele und Eindrücke aus der Musikschule HAUS DER KÜNSTE in Wangen.',
    },
    {
      id: 'QywJdu7Y--s',
      title: 'Winter von Vivaldi – Homerecording',
      caption: 'Musikalischer Beitrag aus dem HAUS DER KÜNSTE: „Winter“ von Antonio Vivaldi.',
    },
  ],
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const mainNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Unterricht',
    href: '/unterricht/',
    children: [
      {
        label: 'Übersicht Unterrichtsangebote',
        href: '/unterricht/',
        description: 'Alle Programme von klein bis groß im Überblick',
      },
      {
        label: 'Musikalische Früherziehung',
        href: '/mfe/',
        description: 'Musik-Kängurus ab 1,5 Jahren & MFE ab 3 Jahren',
      },
      {
        label: 'Gruppenmusizieren (5–7 Jahre)',
        href: '/gruppenmusizieren/',
        description: 'Flöten-, Tasten-, Gitarrenkinder & Kindertrommeln',
      },
      {
        label: 'Instrumental- & Gesangsunterricht',
        href: '/instrumente/',
        description: '28 Fächer für Anfänger & Fortgeschrittene',
      },
      {
        label: 'Workshops',
        href: '/workshops/',
        description: 'Djembé, Veeh-Harfe & Didgeridoo',
      },
      {
        label: 'Ensembles & Bands',
        href: '/ensembles/',
        description: 'Folk-Ensembles, Veeh-Harfe & Rockband',
      },
      {
        label: 'Gebühren & Bedingungen',
        href: '/gebuehren/',
        description: 'Monatliche Tarife, Familienermäßigung & AGB',
      },
    ],
  },
  { label: 'Termine', href: '/termine/' },
  { label: 'Musik-Zeitkarte', href: '/musikzeitkarte/' },
  { label: 'Veeh-Harfe', href: '/veeh-harfe/' },
  {
    label: 'Kontakt',
    href: '/kontakt/',
    children: [
      { label: 'Kontakt & Anfahrt', href: '/kontakt/' },
      { label: 'Datenschutz', href: '/datenschutz/' },
      { label: 'Impressum', href: '/kontakt/impressum/' },
      { label: 'Barrierefreiheit', href: '/barrierefreiheit/' },
    ],
  },
];
