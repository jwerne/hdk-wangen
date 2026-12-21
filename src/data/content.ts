/**
 * Strukturierte Inhaltsdaten der Musikschule HAUS DER KÜNSTE.
 * Alle Preise, Workshops, Termine und Angebote lassen sich hier zentral
 * (und in Phase 2 direkt über ein CMS) aktualisieren.
 */

export const homeHighlights = [
  'mit Angeboten für Jung und Alt',
  'für Anfänger und Fortgeschrittene',
  'für Laienmusiker und angehende Profis',
  'mit schülerzentriertem Unterricht ohne Leistungsdruck',
  'die die Liebe zur Musik weckt',
  'mit Unterrichtsorten in Wangen und in Vogt',
  'mit derzeit ca. 300 Schülerinnen und Schülern',
  'mit 19 Lehrerinnen und Lehrern',
];

export const homeGallery = [
  {
    src: '/images/home-1.jpg',
    alt: 'Musikunterricht im Haus der Künste in Wangen',
  },
  {
    src: '/images/home-2.jpg',
    alt: 'Schülerin und Schüler beim gemeinsamen Musizieren',
  },
  {
    src: '/images/home-3.jpg',
    alt: 'Bühnenauftritt von Schülerinnen und Schülern der Musikschule',
  },
  {
    src: '/images/home-4.jpg',
    alt: 'Veeh-Harfen-Ensemble beim gemeinsamen Spiel',
  },
  {
    src: '/images/home-5.jpg',
    alt: 'Bandprobe im Haus der Künste',
  },
];

export const unterrichtCards = [
  {
    title: 'Musikalische Früherziehung',
    age: 'für Kinder ab 1½ bzw. 3 Jahren',
    description:
      'Singen, Tanzen, Rhythmus und erste Instrumente ohne Leistungsdruck – als Musik-Kängurus mit Elternteil und ab 3 Jahren in der Gruppe.',
    href: '/mfe/',
    image: '/images/unterricht-mfe.jpg',
    imageAlt: 'Kinder in der Musikalischen Früherziehung beim gemeinsamen Musizieren',
  },
  {
    title: 'Gruppenmusizieren',
    age: 'für Kinder von ca. 5 – 7 Jahren',
    description:
      'Flötenkinder, Tastenkinder, Gitarrenkinder und Kindertrommeln: der ideale spielerische Einstieg in den Instrumentalunterricht.',
    href: '/gruppenmusizieren/',
    image: '/images/unterricht-gruppen.jpg',
    imageAlt: 'Kinder beim Gruppenmusizieren an ihren Instrumenten',
  },
  {
    title: 'Instrumental- & Gesangsunterricht',
    age: 'für Jung und Alt',
    description:
      'Individueller Einzel- oder Zweierunterricht in 28 Fächern – von Klavier, Gitarre und Geige über Blasinstrumente bis Schlagzeug und Gesang.',
    href: '/instrumente/',
    image: '/images/unterricht-instrumente.jpg',
    imageAlt: 'Schülerin im Instrumentalunterricht im Haus der Künste',
  },
  {
    title: 'Ensembles & Bands',
    age: 'für Anfänger und Fortgeschrittene',
    description:
      'Gemeinsam mehrstimmig musizieren im Folk-Ensemble (Saitenwind & Vogter Musikusse), im Veeh-Harfen-Ensemble oder in der Rockband.',
    href: '/ensembles/',
    image: '/images/unterricht-ensembles.jpg',
    imageAlt: 'Das Folk-Ensemble Saitenwind beim gemeinsamen Auftritt',
  },
];

export const instrumentGroups = [
  {
    category: 'Tasteninstrumente',
    items: ['Klavier', 'Keyboard', 'Akkordeon'],
  },
  {
    category: 'Zupf- & Saiteninstrumente',
    items: ['Gitarre', 'E-Gitarre', 'E-Bass', 'Ukulele', 'Mandoline', 'Tischharfe', 'Veeh-Harfe'],
  },
  {
    category: 'Streichinstrumente',
    items: ['Geige', 'Bratsche'],
  },
  {
    category: 'Holz- & Blechblasinstrumente',
    items: ['Blockflöten', 'Querflöte', 'Saxophon', 'Klarinette', 'Trompete', 'Posaune', 'Tenorhorn'],
  },
  {
    category: 'Schlagzeug & Percussion',
    items: ['Schlagzeug', 'Cajon', 'Djembe'],
  },
  {
    category: 'Gesang, Bands & Kreatives',
    items: ['Populargesang', 'Klassischer Gesang', 'Stimmbildung', 'Bands', 'Ensembles', 'Songwriting'],
  },
];

export interface WorkshopItem {
  id: string;
  title: string;
  subtitle: string;
  schedule: string;
  cost: string;
  participants: string;
  instructor: string;
  rentalNote: string;
  image: string;
  imageAlt: string;
  summary: string;
  details: string[];
  highlights?: string[];
  instructorLinks?: { label: string; href: string }[];
  extraLink?: { label: string; href: string };
}

export const workshops2027: WorkshopItem[] = [
  {
    id: 'djembe',
    title: 'Djembe / Trommel-Workshop',
    subtitle: 'Afrikanische Rhythmen für Einsteiger*innen',
    schedule: 'Frühjahr 2027 – nach Vereinbarung',
    cost: '35,00 €',
    participants: 'Jugendliche und Erwachsene, ab 5 – 15 Personen',
    instructor:
      'Antje Leydel-Lehmann, Rhythmuspädagogin & Musiktherapeutin (HPG) mit langjähriger Erfahrung in klinischer und freier Praxis',
    rentalNote: 'Bitte gebt bei der Anmeldung an, ob ihr ein Leihinstrument benötigt.',
    image: '/images/workshop-djembe.jpg',
    imageAlt: 'Afrikanische Djembé-Trommeln im Trommel-Workshop',
    summary:
      'Traditionelle Rhythmen und Lieder aus Westafrika bieten uns ein faszinierendes Musikerleben – klangvolle Grooves, wilde Wirbel und einfache Wechselgesänge.',
    details: [
      'Traditionelle Rhythmen und Lieder aus Westafrika bieten uns ein faszinierendes Musikerleben. Klangvolle Grooves, wilde Wirbel und einfache Wechselgesänge. Trommeln als intensiver Ausdruck von Kraft und Lebensfreude!',
      'Vermittelt werden auf ganzheitliche Weise Grundkenntnisse auf der afrikanischen Djembé und den Basstrommeln. Auf spielerischen Wegen koordinieren sich mehr und mehr unsere Hände auf dem Trommelfell und bilden Bewegungsmuster, die bald „von alleine“ durch unsere Hände fließen. Im allmählich mehrstimmigen Zusammenklang entfaltet sich durch die polyrhythmischen Strukturen eine Gesamtmelodie.',
      'Dabei entsteht ein ganz besonderes Gefühl des Verbunden- und Getragenseins in der Gruppe, und dieser „Flow“ ermöglicht Eintauchen und Abschalten vom Alltag. Neben dem Erlernen traditioneller Pattern ist auch „Spielraum“ für die freie rhythmische Improvisation vorhanden. Welcome to drum!',
    ],
  },
  {
    id: 'veeh-harfe',
    title: 'Veeh-Harfen Schnupperkurs',
    subtitle: 'für Kinder, Jugendliche und Erwachsene',
    schedule: 'Frühjahr 2027 – nach Vereinbarung',
    cost: '35,00 € (inkl. Leihinstrument)',
    participants: 'ab 4 Personen',
    instructor: 'Katja Füting',
    rentalNote: 'Bei Anmeldung bitte angeben, ob ein Leihinstrument benötigt wird.',
    image: '/images/workshop-veeh.jpg',
    imageAlt: 'Veeh-Harfe mit untergelegter Notenschablone',
    summary:
      'Alle Interessierten können dieses besondere Saiteninstrument kennenlernen und ganz schnell bekannte Lieder darauf spielen – ganz ohne Notenkenntnisse.',
    details: [
      'Alle Interessierten können hier dieses besondere Saiteninstrument kennenlernen und ganz schnell bekannte Lieder darauf spielen. Die Veeh-Harfe kann man ganz ohne Notenkenntnisse lernen.',
      'In entspannter Atmosphäre lernen Sie in 2 bis 2,5 Stunden die Grundlagen und spielen schon bald erste gemeinsame Melodien.',
    ],
    extraLink: {
      label: 'Alle Infos zur Veeh-Harfe',
      href: '/veeh-harfe/',
    },
  },
  {
    id: 'didgeridoo',
    title: 'Didgeridoo und Zirkularatmung',
    subtitle:
      'für alle Interessenten an der Zirkularatmung – am Didgeridoo oder an Holz- und Blechblasinstrumenten',
    schedule: 'Samstag nach Absprache, 10:00 – ca. 13:00 Uhr',
    cost: '35,00 €',
    participants: 'Jugendliche und Erwachsene, ab 5 – 12 Personen',
    instructor:
      'Michael T. Otto, Jazzmusiker, Pädagoge, Komponist, Arrangeur und Gründer diverser Ensembles wie z. B. der Band „STUBENJAZZ“. Entwickler der ELEPHANT-Instrumente und Erfinder u. a. des bekannten Whisper-Penny®.',
    rentalNote:
      'Bitte gebt bei der Anmeldung an, ob ihr ein Didgeridoo ausleihen möchtet oder euer eigenes Blasinstrument mitbringt.',
    image: '/images/workshop-didgeridoo.jpg',
    imageAlt: 'Traditionell bemaltes Didgeridoo',
    summary:
      'Anfänger und Fortgeschrittene erlernen oder verfeinern die spezielle Spieltechnik der Zirkularatmung anhand einfacher, praxisnaher Übungen.',
    details: [
      'Anfänger, aber auch Fortgeschrittene, die schon einen Kurs besucht haben, können hier die spezielle Spieltechnik, die Zirkularatmung (Atmen während des Spielens), lernen bzw. weiter üben und verfeinern.',
      'Es gibt viele mysteriöse Geschichten über die Zirkularatmung bzw. Permanentatmung. Dabei handelt es sich nur um eine relativ simple Atemtechnik, die euch – richtig angewendet – beim Musikmachen viele Vorteile bringen kann, egal ob ihr Didgeridoo lernen möchtet oder Blockflöte, Trompete, Saxophon oder ein anderes Blasinstrument spielt. Neben dem praktischen Einsatz im musikalischen Alltag dient die Zirkularatmung aber in erster Linie der Atemkontrolle.',
      'Unterschiedliche Töne werden erzeugt, mit denen man am Didgeridoo und anderen Blasinstrumenten fast unendliche Phrasen spielen kann. In dem Workshop kann jeder die Zirkularatmung anhand einfacher Übungen erlernen und eventuell schon auf seinem Instrument umsetzen.',
    ],
    highlights: ['Atmung & Tonerzeugung', 'Zirkularatmung', 'Multiphones Spiel'],
    instructorLinks: [{ label: 'www.mtotto.de', href: 'https://www.mtotto.de' }],
  },
];

export const workshopConditions = [
  'Die Anmeldung per Telefon oder Internet ist verbindlich.',
  'Die Kursgebühren sind bei Kursbeginn zu entrichten.',
  'Für Sach- und Personenschäden sowie den Verlust von Gegenständen wird keine Haftung übernommen.',
  'Im Falle einer nachträglichen Verhinderung ist eine rechtzeitige Absage erforderlich.',
];

export const feeCategories = [
  {
    title: 'Musikalische Früherziehung',
    rows: [{ label: 'Gruppe (5–10 Kinder)', duration: '45 Min.', price: '30,50 €' }],
  },
  {
    title: 'Gruppenmusizieren (ca. 5–7 Jahre)',
    subtitle: 'Flötenkinder, Tastenkinder, Gitarrenkinder, Kindertrommeln (Dauer ca. 2 Jahre)',
    rows: [
      { label: '2 Kinder', duration: '30 Min.', price: '45,50 €' },
      { label: '3–4 Kinder', duration: '40 Min.', price: '45,50 €' },
      { label: 'ab 5 Kinder', duration: '45 Min.', price: '45,50 €' },
    ],
  },
  {
    title: 'Instrumentalunterricht',
    subtitle: 'zuzüglich 1,00 € GEMA-Kopierlizenz pro Monat',
    rows: [
      { label: 'Einzelunterricht', duration: '30 Min.', price: '84,50 €' },
      { label: 'Einzelunterricht', duration: '45 Min.', price: '117,00 €' },
      { label: 'Zweierunterricht', duration: '30 Min.', price: '58,00 €' },
      { label: 'Zweierunterricht', duration: '45 Min.', price: '76,00 €' },
    ],
  },
  {
    title: 'Gesangsunterricht',
    subtitle: 'zuzüglich 1,00 € GEMA-Kopierlizenz pro Monat',
    rows: [
      { label: 'Einzelunterricht', duration: '30 Min.', price: '89,50 €' },
      { label: 'Einzelunterricht', duration: '45 Min.', price: '123,50 €' },
      { label: 'Zweierunterricht', duration: '30 Min.', price: '62,00 €' },
      { label: 'Zweierunterricht', duration: '45 Min.', price: '83,00 €' },
    ],
  },
  {
    title: 'Rockband & Ensembles',
    rows: [
      { label: 'Rockband (ab 4 Personen, 14-tägig)', duration: '60 Min.', price: '24,00 €' },
      { label: 'Rockband für HdK-SchülerInnen', duration: '60 Min.', price: '16,00 €' },
      { label: 'Ensembles (ab 4 Personen, monatlich)', duration: '50–60 Min.', price: '12,00 €' },
      { label: 'Ensembles für HdK-SchülerInnen', duration: '50–60 Min.', price: '10,00 €' },
    ],
  },
];

export const zeitkartePrices = {
  instrumental: [
    { minutes: '90 Min.', split: '= 3 × 30 Min.', price: '96,30 €' },
    { minutes: '120 Min.', split: '= 4 × 30 Min.', price: '128,40 €' },
    { minutes: '150 Min.', split: '= 5 × 30 Min.', price: '160,50 €' },
    { minutes: '300 Min.', split: '= 10 × 30 Min.', price: '315,00 €' },
  ],
  gesang: [
    { minutes: '90 Min.', split: '= 3 × 30 Min. oder 2 × 45 Min.', price: '102,00 €' },
    { minutes: '120 Min.', split: '= 4 × 30 Min.', price: '136,00 €' },
    { minutes: '150 Min.', split: '= 5 × 30 Min.', price: '170,00 €' },
    { minutes: '300 Min.', split: '= 10 × 30 Min.', price: '334,00 €' },
  ],
  agb: [
    'Die Zeitkarte für Musikunterricht kann grundsätzlich nur für Erwachsene, die Zeitkarte für Schauspielunterricht für Jugendliche ab 14 Jahren und Erwachsene erworben werden.',
    'Die Musik-Zeitkarte kann für eine selbst zu bestimmende Minutenzahl (ab 90 Min. bzw. ab 60 Min. in 5-Minuten-Schritten) gekauft werden.',
    'Die Musik-Zeitkarte hat eine Gültigkeit von 12 Monaten ab Kaufdatum. Es besteht kein Umtausch- oder Rückgaberecht.',
    'Die Musik-Zeitkarte ist grundsätzlich nicht übertragbar.',
    'Der erste Unterrichtstermin wird in der Regel mit der Schulverwaltung vereinbart. Weitere Termine und die jeweilige Dauer werden ausschließlich mit dem Lehrer / der Lehrerin vereinbart.',
    'Es besteht kein Anspruch auf einen regelmäßigen Unterrichtstermin.',
    'Im Verhinderungsfall muss der vereinbarte Termin mindestens 48 Stunden vorher bei dem Lehrer / der Lehrerin abgesagt werden, ansonsten gilt die Unterrichtseinheit als erteilt und die vereinbarte Dauer (mind. 30 Minuten) wird somit abgerechnet.',
    'Für Unterricht mit der Musik-Zeitkarte gibt es keine Ermäßigungen, auch nicht für andere Familienmitglieder, die regelmäßig Unterricht haben.',
    'Die Zahlung der Musik-Zeitkarte erfolgt in bar, per SEPA-Basis-Lastschrift oder per Vorkasse auf Rechnung vor Antritt der ersten Unterrichtseinheit.',
    'In den Schulferien und beweglichen Ferientagen der Wangener Schulen und an gesetzlichen Feiertagen findet in der Regel kein Unterricht statt.',
  ],
};

export interface EventItem {
  id: string;
  dateLabel: string;
  year: string;
  title: string;
  location?: string;
  description: string[];
  images: { src: string; alt: string }[];
  externalLink?: { label: string; href: string };
}

/**
 * Kuratierte aktuelle & jüngste Rückblicke (2025–2026).
 * Ältere Archive (2019–2024) wurden bewusst nicht übernommen.
 */
export const recentEvents: EventItem[] = [
  {
    id: 'adventsmusizieren-2026',
    dateLabel: 'Dezember 2026',
    year: '2026',
    title: 'Adventsmusizieren 2026',
    location: 'Treffpunkt Aumühle, Wangen',
    description: [
      'Stimmungsvolle Adventsklänge mit Schülerinnen, Schülern und Ensembles des Haus der Künste in der Vorweihnachtszeit.',
    ],
    images: [
      { src: '/images/termine-aumuehle-2026.jpg', alt: 'Adventsmusizieren 2026 im Treffpunkt Aumühle' },
      { src: '/images/termine-aumuehle-2026-2.jpg', alt: 'Gemeinsames Musizieren beim Adventskonzert 2026' },
    ],
  },
  {
    id: 'altstadtfest-2026',
    dateLabel: 'Sommer 2026',
    year: '2026',
    title: 'Unsere Projektband beim Altstadtfest Wangen',
    location: 'Bühne am Marktplatz, Wangen',
    description: [
      'Mit voller Energie auf der Marktplatz-Bühne beim Wangener Altstadtfest – vielen Dank für euren tollen Auftritt!',
    ],
    images: [
      { src: '/images/termine-band-2026.jpg', alt: 'Projektband der Musikschule Haus der Künste beim Altstadtfest Wangen 2026' },
      { src: '/images/termine-band-2026-2.jpg', alt: 'Live-Auftritt der Projektband auf der Marktplatzbühne' },
    ],
  },
  {
    id: 'tag-der-vielfalt-2026',
    dateLabel: 'Samstag, 23. Mai 2026',
    year: '2026',
    title: 'Tag der Vielfalt – mittendrin statt außen vor',
    location: 'Wangen im Allgäu',
    description: [
      'Zum vielfältigen Programm trugen auch einige Tisch- und Veeh-Harfenspieler*innen bei. Zudem konnten Interessierte an unserem Stand das Musizieren auf der Veeh-Harfe ausprobieren und sich über unsere Angebote informieren.',
    ],
    images: [
      { src: '/images/termine-vielfalt-2026.jpg', alt: 'Veeh-Harfen-Ensemble beim Tag der Vielfalt' },
    ],
  },
  {
    id: 'vorspieltag-2026',
    dateLabel: 'Samstag, 9. Mai 2026',
    year: '2026',
    title: 'Vorspieltag in der Evangelischen Stadtkirche',
    location: 'Gemeindesaal bei der Evangelischen Stadtkirche, Bahnhofstraße 6, Wangen',
    description: [
      'Von 9:30 bis ca. 15:00 Uhr zeigten Kinder, Jugendliche und Erwachsene in ungezwungenem Rahmen die große Bandbreite des Unterrichts – an Klavier, Keyboard, Block- und Querflöte, Schlagzeug, Gitarre, E-Gitarre, Geige, Klarinette, Veeh-Harfe, Akkordeon sowie im Gesang.',
      'Musikalisch reichte das Programm von Kinder- und Volksliedern über Pop, Rock, Blues, Boogie und Jazz bis zu Filmmusik. Der Erlös aus Kaffee, Kuchen und Butterbrezeln kam dem Sozialfonds des Haus der Künste zugute.',
    ],
    images: [
      { src: '/images/termine-vorspiel-geige.jpg', alt: 'Geigenvortrag beim Vorspieltag im Gemeindesaal' },
      { src: '/images/termine-vorspiel-fluegel.jpg', alt: 'Klavierspiel am Flügel beim Vorspieltag' },
    ],
  },
  {
    id: 'advent-2025',
    dateLabel: 'Dezember 2025',
    year: '2025',
    title: 'Adventskonzerte in Wangen und Vogt',
    location: 'Treffpunkt Aumühle, Haus St. Antonius Vogt & Blumen- und Gartenfreunde Vogt',
    description: [
      'Ein stimmungsvoller Abend im Treffpunkt Aumühle gemeinsam mit St. Konrad und dem Teilhabeprojekt GeWin – Gemeinsam Wangen inklusiv, ergänzt durch festliche Adventsfeiern im Haus St. Antonius (5.12.2025) sowie bei den Blumen- und Gartenfreunden Vogt (6.12.2025).',
    ],
    images: [
      { src: '/images/termine-aumuehle-2025.jpg', alt: 'Adventskonzert im Treffpunkt Aumühle 2025' },
      { src: '/images/termine-vogt-2025.jpg', alt: 'Adventsfeier der Blumen- und Gartenfreunde Vogt 2025' },
      { src: '/images/termine-antonius-2025.jpg', alt: 'Adventsfeier im Haus St. Antonius Vogt 2025' },
    ],
    externalLink: {
      label: 'Pressebericht in der Schwäbischen Zeitung (24.12.2025)',
      href: 'https://www.schwaebische.de/regional/allgaeu/heimat/musik-verbindet-menschen-4217319',
    },
  },
  {
    id: 'vorspieltag-2025',
    dateLabel: 'Samstag, 5. Juli 2025',
    year: '2025',
    title: 'Öffentlicher Vorspieltag mit rund 90 Schülerinnen und Schülern',
    location: 'Gemeindesaal der Evangelischen Stadtkirche Wangen',
    description: [
      'Am 5. Juli 2025 lud die Musikschule Haus der Künste zum öffentlichen Vorspieltag ein und verwandelte den Gemeindesaal in einen Ort voller Musik und Begegnung. Rund 90 Schülerinnen und Schüler präsentierten ihr Können – von den ersten zaghaften Tönen kleiner Anfängerinnen und Anfänger bis zu eindrucksvollen Beiträgen Fortgeschrittener.',
      'Zu hören waren Stücke auf Klavier, Block- und Querflöte, Geige, Klarinette, Gitarre, E-Gitarre, E-Bass, Veeh-Harfe, Akkordeon, Schlagzeug und Gesang. Der Erlös aus dem Kuchen- und Brezelverkauf kam dem Sozialfonds der Musikschule zugute.',
    ],
    images: [
      { src: '/images/termine-vorspiel-drums.jpg', alt: 'Schlagzeugbeitrag beim öffentlichen Vorspieltag' },
      { src: '/images/termine-vorspiel-gesang.jpg', alt: 'Gesang und Gitarre beim Vorspieltag 2025' },
    ],
  },
];
