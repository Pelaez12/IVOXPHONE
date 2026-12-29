export type ConditionFilter = 'Todos' | 'Sellados' | 'Open Box';
export type SeriesFilter =
  | 'Todas'
  | 'Serie 18'
  | 'Serie 17'
  | 'Serie 16'
  | 'Serie 15'
  | 'Serie 14'
  | 'Serie 13';

export interface ProductFinish {
  name: string;
  hex: string;
  image: string;
  isDarkCard?: boolean;
}

export interface ModelVariant {
  id: string;
  condition: 'Sellado' | 'Open Box' | 'Por confirmar';
  storage: string;
  sim: string;
  price: string;
  priceNumeric: number;
  label: string;
}

export interface IphoneModel {
  id: string;
  series: Exclude<SeriesFilter, 'Todas'>;
  name: string;
  eyebrow?: string;
  eyebrowTone?: 'new' | 'violet' | 'subtle';
  tagline: string;
  image: string;
  cardBackdrop: string;
  isDarkCard?: boolean;
  finishes: ProductFinish[];
  conditions: ('Sellado' | 'Open Box')[];
  variants: ModelVariant[];
  pricePrefix: string;
  priceLabel: string;
  priceNote: string;
  specs: {
    display: string;
    chip: string;
    camera: string;
    battery: string;
    connectivity: string;
    verification: string;
  };
  includedGifts: string[];
}

export interface ChapterItem {
  id: string;
  label: string;
  badge?: string;
  thumbnail: string;
  targetSeries?: Exclude<SeriesFilter, 'Todas'>;
  action?: 'scroll-series' | 'open-compare' | 'scroll-gifts' | 'filter-openbox';
}

export interface HeroSlide {
  id: string;
  tabLabel: string;
  modelName: string;
  headline: string;
  badgeText: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
  theme: 'dark' | 'light';
  modelId: string;
  quotePrice: string;
  quoteCondition: string;
  quoteStorage: string;
  quoteSim?: string;
  imagePosition?: string;
}

export interface DiscoverCard {
  id: string;
  category: string;
  headline: string;
  image: string;
  imageLayout?: 'full-bleed' | 'below-header';
  theme: 'dark' | 'light';
  modalTitle: string;
  modalLead: string;
  bullets: { title: string; desc: string }[];
  footnote?: string;
}

export interface AccordionStep {
  id: string;
  title: string;
  description: string;
  caption: string;
  captionSub: string;
  image: string;
  layout?: 'portrait-showcase' | 'landscape-fill';
  ctaLabel?: string;
  ctaHref?: string;
}

export const CHAPTER_ITEMS: ChapterItem[] = [
  {
    id: 'ch-s18',
    label: 'Serie 18 Pro',
    badge: 'Nuevo',
    thumbnail: '/images/studio/catalog/18-borgona.jpg',
    targetSeries: 'Serie 18',
    action: 'scroll-series',
  },
  {
    id: 'ch-s17',
    label: 'Serie 17',
    badge: 'Sellado / OB',
    thumbnail: '/images/studio/catalog/17pm-naranja.jpg',
    targetSeries: 'Serie 17',
    action: 'scroll-series',
  },
  {
    id: 'ch-s16',
    label: 'Serie 16',
    badge: 'Desde S/ 2,300',
    thumbnail: '/images/studio/catalog/16pro-desierto.jpg',
    targetSeries: 'Serie 16',
    action: 'scroll-series',
  },
  {
    id: 'ch-s15',
    label: 'Serie 15',
    thumbnail: '/images/studio/catalog/15-negro-rosa.jpg',
    targetSeries: 'Serie 15',
    action: 'scroll-series',
  },
  {
    id: 'ch-s14',
    label: 'Serie 14',
    thumbnail: '/images/studio/catalog/14pro-morado.jpg',
    targetSeries: 'Serie 14',
    action: 'scroll-series',
  },
  {
    id: 'ch-s13',
    label: 'Serie 13',
    badge: 'Desde S/ 1,450',
    thumbnail: '/images/studio/catalog/13pm-azul-sierra.jpg',
    targetSeries: 'Serie 13',
    action: 'scroll-series',
  },
  {
    id: 'ch-openbox',
    label: 'Open Box',
    badge: 'Verificados',
    thumbnail: '/images/studio/catalog/14-azul.jpg',
    action: 'filter-openbox',
  },
  {
    id: 'ch-gifts',
    label: 'Regalos IVOX',
    thumbnail: '/images/studio/thumb-regalos-ivox.jpg',
    action: 'scroll-gifts',
  },
  {
    id: 'ch-compare',
    label: 'Comparar',
    thumbnail: '/images/studio/catalog/18-colores.jpg',
    action: 'open-compare',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-18-pro-max',
    tabLabel: 'iPhone 18 Pro Max',
    modelName: 'iPhone 18 Pro Max',
    headline: 'El Pro va por más. Ya disponible en IVOX.',
    badgeText: 'Nuevo Sellado · eSIM · Lista Blanca OSIPTEL · Desde S/\u00A05,900',
    primaryCta: 'Cotizar aquí',
    secondaryCta: 'Ver precios',
    image: '/images/studio/catalog/hero-18-pro-borgona.jpg',
    theme: 'dark',
    modelId: 'iphone-18-pro-max',
    quotePrice: 'S/ 5,900',
    quoteCondition: 'Nuevo Sellado',
    quoteStorage: '256 GB',
    quoteSim: 'eSIM',
    imagePosition: 'object-[70%_center]',
  },
  {
    id: 'slide-17-pro-max',
    tabLabel: 'iPhone 17 Pro Max',
    modelName: 'iPhone 17 Pro Max',
    headline: 'Sellado y Open Box en versión eSIM o CHIP.',
    badgeText: 'Desde S/\u00A04,300 (Open Box) · S/\u00A04,700 (Sellado)',
    primaryCta: 'Cotizar aquí',
    secondaryCta: 'Ver precios',
    image: '/images/studio/catalog/hero-17-pro-max.jpg',
    theme: 'dark',
    modelId: 'iphone-17-pro-max',
    quotePrice: 'S/ 4,300',
    quoteCondition: 'Open Box',
    quoteStorage: '256 GB',
    quoteSim: 'eSIM',
    imagePosition: 'object-center',
  },
  {
    id: 'slide-ivox-store',
    tabLabel: 'Tienda Física',
    modelName: 'IVOX PHONE',
    headline: 'Pruébalo en persona en Galería Center.',
    badgeText: 'Stand 125 · Jr. Mariscal Luzuriaga 355, Jesús María · Reserva con 50%',
    primaryCta: 'Cómo llegar',
    secondaryCta: 'Ver catálogo',
    image: '/images/studio/hero-ivox-store-wide.jpg',
    theme: 'dark',
    modelId: 'iphone-18-pro',
    quotePrice: 'S/ 5,000',
    quoteCondition: 'Nuevo Sellado',
    quoteStorage: '256 GB',
    imagePosition: 'object-[68%_center]',
  },
];

export const IPHONE_MODELS: IphoneModel[] = [
  /* ===================== SERIE 18 ===================== */
  {
    id: 'iphone-18-pro-max',
    series: 'Serie 18',
    name: 'iPhone 18 Pro Max',
    eyebrow: 'Nuevo',
    eyebrowTone: 'new',
    tagline: 'El tope de gama de la Serie 18, nuevo sellado con entrega inmediata en tienda.',
    image: '/images/studio/catalog/18-borgona.jpg',
    cardBackdrop: '#000000',
    isDarkCard: true,
    finishes: [
      { name: 'Borgoña', hex: '#5C2232', image: '/images/studio/catalog/18-borgona.jpg', isDarkCard: true },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/18-colores.jpg', isDarkCard: true },
      { name: 'Glaciar', hex: '#94AEC8', image: '/images/studio/catalog/18-glaciar.jpg', isDarkCard: true },
      { name: 'Plata', hex: '#E3E4E6', image: '/images/studio/catalog/18-plata.jpg', isDarkCard: true },
      { name: 'Negro', hex: '#232325', image: '/images/studio/catalog/18-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado'],
    variants: [
      { id: '18pm-s-256-esim', condition: 'Sellado', storage: '256 GB', sim: 'eSIM', price: 'S/ 5,900', priceNumeric: 5900, label: '256 GB eSIM' },
      { id: '18pm-s-512-esim', condition: 'Sellado', storage: '512 GB', sim: 'eSIM', price: 'S/ 6,800', priceNumeric: 6800, label: '512 GB eSIM' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 5,900',
    priceNote: 'Nuevo Sellado · eSIM · Accesorios de regalo',
    specs: {
      display: '6.9" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip serie A Pro de última generación',
      camera: 'Sistema triple Pro Fusion de 48 MP',
      battery: 'Máxima autonomía en un iPhone · USB-C',
      connectivity: '5G libre · eSIM · Lista Blanca OSIPTEL',
      verification: 'Caja sellada verificable en checkcoverage.apple.com',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-18-pro',
    series: 'Serie 18',
    name: 'iPhone 18 Pro',
    eyebrow: 'Nuevo',
    eyebrowTone: 'new',
    tagline: 'Toda la potencia y cámara Pro de la Serie 18 en formato cómodo de bolsillo.',
    image: '/images/studio/catalog/18-colores.jpg',
    cardBackdrop: '#000000',
    isDarkCard: true,
    finishes: [
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/18-colores.jpg', isDarkCard: true },
      { name: 'Borgoña', hex: '#5C2232', image: '/images/studio/catalog/18-borgona.jpg', isDarkCard: true },
      { name: 'Glaciar', hex: '#94AEC8', image: '/images/studio/catalog/18-glaciar.jpg', isDarkCard: true },
      { name: 'Plata', hex: '#E3E4E6', image: '/images/studio/catalog/18-plata.jpg', isDarkCard: true },
      { name: 'Negro', hex: '#232325', image: '/images/studio/catalog/18-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado'],
    variants: [
      { id: '18p-s-256-esim', condition: 'Sellado', storage: '256 GB', sim: 'eSIM', price: 'S/ 5,000', priceNumeric: 5000, label: '256 GB eSIM' },
      { id: '18p-s-512-esim', condition: 'Sellado', storage: '512 GB', sim: 'eSIM', price: 'S/ 5,900', priceNumeric: 5900, label: '512 GB eSIM' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 5,000',
    priceNote: 'Nuevo Sellado · eSIM · Accesorios de regalo',
    specs: {
      display: '6.3" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip serie A Pro de última generación',
      camera: 'Sistema triple Pro Fusion de 48 MP',
      battery: 'Batería todo el día · USB-C',
      connectivity: '5G libre · eSIM · Lista Blanca OSIPTEL',
      verification: 'Caja sellada verificable en mostrador IVOX',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },

  /* ===================== SERIE 17 ===================== */
  {
    id: 'iphone-17-pro-max',
    series: 'Serie 17',
    name: 'iPhone 17 Pro Max',
    eyebrow: 'Sellado y Open Box',
    eyebrowTone: 'violet',
    tagline: 'Disponible en Nuevo Sellado y Open Box, en versión eSIM o CHIP físico.',
    image: '/images/studio/catalog/17pm-naranja.jpg',
    cardBackdrop: '#000000',
    isDarkCard: true,
    finishes: [
      { name: 'Naranja Cósmico', hex: '#E0722F', image: '/images/studio/catalog/17pm-naranja.jpg', isDarkCard: true },
      { name: 'Azul Profundo', hex: '#2B4478', image: '/images/studio/catalog/17pm-azul.jpg', isDarkCard: true },
      { name: 'Plata', hex: '#DCDFE4', image: '/images/studio/catalog/17pm-plata.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado', 'Open Box'],
    variants: [
      { id: '17pm-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM', price: 'S/ 4,300', priceNumeric: 4300, label: '256 GB eSIM (OB)' },
      { id: '17pm-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 4,600', priceNumeric: 4600, label: '256 GB CHIP (OB)' },
      { id: '17pm-s-256-esim', condition: 'Sellado', storage: '256 GB', sim: 'eSIM', price: 'S/ 4,700', priceNumeric: 4700, label: '256 GB eSIM (Sellado)' },
      { id: '17pm-s-256-chip', condition: 'Sellado', storage: '256 GB', sim: 'CHIP', price: 'S/ 5,100', priceNumeric: 5100, label: '256 GB CHIP (Sellado)' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 4,300',
    priceNote: 'Open Box desde S/ 4,300 · Sellado desde S/ 4,700',
    specs: {
      display: '6.9" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip A19 Pro',
      camera: 'Triple cámara Pro de 48 MP + Zoom óptico',
      battery: 'Excelente autonomía diaria · Carga USB-C',
      connectivity: '5G libre · Disponible en eSIM o CHIP físico',
      verification: 'Revisión de IMEI OSIPTEL, Face ID y True Tone en vivo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-17-pro',
    series: 'Serie 17',
    name: 'iPhone 17 Pro',
    eyebrow: 'Chip A19 Pro',
    eyebrowTone: 'violet',
    tagline: 'Potencia Pro de 6.3 pulgadas, cámara triple Pro Fusion de 48 MP y cuerpo unibody.',
    image: '/images/studio/catalog/17pm-azul.jpg',
    cardBackdrop: '#000000',
    isDarkCard: true,
    finishes: [
      { name: 'Azul Profundo', hex: '#2B4478', image: '/images/studio/catalog/17pm-azul.jpg', isDarkCard: true },
      { name: 'Naranja Cósmico', hex: '#E0722F', image: '/images/studio/catalog/17pm-naranja.jpg', isDarkCard: true },
      { name: 'Plata', hex: '#DCDFE4', image: '/images/studio/catalog/17pm-plata.jpg', isDarkCard: true },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/17pro-colores.jpg', isDarkCard: false },
    ],
    conditions: ['Sellado', 'Open Box'],
    variants: [
      { id: '17p-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM', price: 'S/ 3,950', priceNumeric: 3950, label: '256 GB eSIM (OB)' },
      { id: '17p-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 4,200', priceNumeric: 4200, label: '256 GB CHIP (OB)' },
      { id: '17p-s-256-esim', condition: 'Sellado', storage: '256 GB', sim: 'eSIM', price: 'S/ 4,500', priceNumeric: 4500, label: '256 GB eSIM (Sellado)' },
      { id: '17p-s-256-chip', condition: 'Sellado', storage: '256 GB', sim: 'CHIP', price: 'S/ 4,700', priceNumeric: 4700, label: '256 GB CHIP (Sellado)' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 3,950',
    priceNote: 'Open Box desde S/ 3,950 · Sellado desde S/ 4,500',
    specs: {
      display: '6.3" Super Retina XDR ProMotion 120 Hz (hasta 3,000 nits)',
      chip: 'Chip A19 Pro · Apple Intelligence',
      camera: 'Sistema triple Pro Fusion de 48 MP con teleobjetivo óptico',
      battery: 'Excelente autonomía · Cámara de vapor · USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Revisión presencial de IMEI, serie Apple y sensores',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-17',
    series: 'Serie 17',
    name: 'iPhone 17',
    eyebrow: 'ProMotion 120 Hz',
    eyebrowTone: 'subtle',
    tagline: 'Pantalla 120 Hz, Chip A19 y cámara Dual Fusion de 48 MP en acabados frescos.',
    image: '/images/studio/catalog/17-lavanda.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Lavanda', hex: '#D8C7E8', image: '/images/studio/catalog/17-lavanda.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/17-colores.jpg', isDarkCard: false },
      { name: 'Azul Niebla', hex: '#A7C3DE', image: '/images/studio/catalog/17-azul-niebla.jpg', isDarkCard: false },
      { name: 'Salvia', hex: '#B4D4B2', image: '/images/studio/catalog/17-salvia.jpg', isDarkCard: false },
      { name: 'Blanco', hex: '#EFEFEF', image: '/images/studio/catalog/17-blanco.jpg', isDarkCard: false },
      { name: 'Negro', hex: '#28292D', image: '/images/studio/catalog/17-negro.jpg', isDarkCard: false },
    ],
    conditions: ['Sellado', 'Open Box'],
    variants: [
      { id: '17-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM', price: 'S/ 2,800', priceNumeric: 2800, label: '256 GB eSIM (OB)' },
      { id: '17-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 2,900', priceNumeric: 2900, label: '256 GB CHIP (OB)' },
      { id: '17-s-256-esim', condition: 'Sellado', storage: '256 GB', sim: 'eSIM', price: 'S/ 3,300', priceNumeric: 3300, label: '256 GB eSIM (Sellado)' },
      { id: '17-s-256-chip', condition: 'Sellado', storage: '256 GB', sim: 'CHIP', price: 'S/ 3,500', priceNumeric: 3500, label: '256 GB CHIP (Sellado)' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,800',
    priceNote: 'Open Box desde S/ 2,800 · Sellado desde S/ 3,300',
    specs: {
      display: '6.3" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip A19 · Apple Intelligence',
      camera: 'Sistema Dual Fusion de 48 MP + cámara frontal mejorada',
      battery: 'Batería para todo el día · Carga rápida USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Validación presencial en Galería Center antes de cancelar el saldo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },

  /* ===================== SERIE 16 ===================== */
  {
    id: 'iphone-16-pro-max',
    series: 'Serie 16',
    name: 'iPhone 16 Pro Max',
    eyebrow: 'Titanio Grado 5',
    eyebrowTone: 'violet',
    tagline: 'Pantalla de 6.9 pulgadas, Chip A18 Pro, Control de Cámara y video 4K a 120 cps.',
    image: '/images/studio/catalog/16pro-desierto.jpg',
    cardBackdrop: '#000000',
    isDarkCard: true,
    finishes: [
      { name: 'Titanio Desierto', hex: '#C6AC92', image: '/images/studio/catalog/16pro-desierto.jpg', isDarkCard: true },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/16pro-colores.jpg', isDarkCard: true },
      { name: 'Titanio Natural', hex: '#B5B0A6', image: '/images/studio/catalog/16pro-natural.jpg', isDarkCard: true },
      { name: 'Titanio Blanco', hex: '#E6E6E4', image: '/images/studio/catalog/16pro-blanco.jpg', isDarkCard: true },
      { name: 'Titanio Negro', hex: '#262628', image: '/images/studio/catalog/16pro-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '16pm-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM', price: 'S/ 3,300', priceNumeric: 3300, label: '256 GB eSIM' },
      { id: '16pm-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 3,599', priceNumeric: 3599, label: '256 GB CHIP' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 3,300',
    priceNote: 'Open Box · Disponible en eSIM o CHIP físico',
    specs: {
      display: '6.9" Super Retina XDR ProMotion 120 Hz · Always-On',
      chip: 'Chip A18 Pro · Apple Intelligence',
      camera: '48 MP Fusion + 48 MP Ultra Gran Angular + Teleobjetivo 5x',
      battery: 'Hasta 33 h de reproducción de video · USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Revisión de IMEI, número de serie Apple y batería en vivo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-16-pro',
    series: 'Serie 16',
    name: 'iPhone 16 Pro',
    eyebrow: 'Titanio · Zoom 5x',
    eyebrowTone: 'violet',
    tagline: 'Todo el sistema Pro de la Serie 16 con teleobjetivo 5x en tamaño de 6.3 pulgadas.',
    image: '/images/studio/catalog/16pro-colores.jpg',
    cardBackdrop: '#000000',
    isDarkCard: true,
    finishes: [
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/16pro-colores.jpg', isDarkCard: true },
      { name: 'Titanio Natural', hex: '#B5B0A6', image: '/images/studio/catalog/16pro-natural.jpg', isDarkCard: true },
      { name: 'Titanio Desierto', hex: '#C6AC92', image: '/images/studio/catalog/16pro-desierto.jpg', isDarkCard: true },
      { name: 'Titanio Blanco', hex: '#E6E6E4', image: '/images/studio/catalog/16pro-blanco.jpg', isDarkCard: true },
      { name: 'Titanio Negro', hex: '#262628', image: '/images/studio/catalog/16pro-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '16p-ob-128-esim', condition: 'Open Box', storage: '128 GB', sim: 'eSIM', price: 'S/ 2,999', priceNumeric: 2999, label: '128 GB eSIM' },
      { id: '16p-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM', price: 'S/ 3,300', priceNumeric: 3300, label: '256 GB eSIM' },
      { id: '16p-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 3,400', priceNumeric: 3400, label: '256 GB CHIP' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,999',
    priceNote: 'Open Box · 128 GB o 256 GB (eSIM / CHIP)',
    specs: {
      display: '6.3" Super Retina XDR ProMotion 120 Hz · Always-On',
      chip: 'Chip A18 Pro · Apple Intelligence',
      camera: '48 MP Fusion + 48 MP Ultra Gran Angular + Teleobjetivo 5x',
      battery: 'Hasta 27 h de reproducción de video · USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Revisión presencial completa antes de cancelar el saldo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-16-plus',
    series: 'Serie 16',
    name: 'iPhone 16 Plus',
    eyebrow: 'Pantalla 6.7" · A18',
    eyebrowTone: 'subtle',
    tagline: 'Gran pantalla de 6.7", Control de Cámara, Chip A18 y autonomía extendida.',
    image: '/images/studio/catalog/16-negro.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Negro', hex: '#2B2D32', image: '/images/studio/catalog/16-negro.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/16-colores.jpg', isDarkCard: false },
      { name: 'Ultramarino', hex: '#5D74E2', image: '/images/studio/catalog/16-ultramarino.jpg', isDarkCard: false },
      { name: 'Verde Azulado', hex: '#63B6B0', image: '/images/studio/catalog/16-verde-azulado.jpg', isDarkCard: false },
      { name: 'Rosa', hex: '#E97DB3', image: '/images/studio/catalog/16-rosa.jpg', isDarkCard: false },
      { name: 'Blanco', hex: '#EFEFEF', image: '/images/studio/catalog/16-blanco.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '16pl-ob-128-esim', condition: 'Open Box', storage: '128 GB', sim: 'eSIM', price: 'S/ 2,699', priceNumeric: 2699, label: '128 GB eSIM' },
      { id: '16pl-ob-128-chip', condition: 'Open Box', storage: '128 GB', sim: 'CHIP', price: 'S/ 2,899', priceNumeric: 2899, label: '128 GB CHIP' },
      { id: '16pl-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 3,100', priceNumeric: 3100, label: '256 GB CHIP' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,699',
    priceNote: 'Open Box · Disponible en eSIM o CHIP físico',
    specs: {
      display: '6.7" Super Retina XDR OLED · Dynamic Island',
      chip: 'Chip A18 · Apple Intelligence',
      camera: 'Sistema dual Fusion de 48 MP + fotografía macro',
      battery: 'Hasta 27 h de reproducción de video · USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Validación de IMEI OSIPTEL y sensores en mostrador',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-16',
    series: 'Serie 16',
    name: 'iPhone 16',
    eyebrow: 'Chip A18 · Control de Cámara',
    eyebrowTone: 'subtle',
    tagline: 'Cámara vertical de 48 MP, botón de Acción, Control de Cámara y Chip A18.',
    image: '/images/studio/catalog/16-ultramarino.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Ultramarino', hex: '#5D74E2', image: '/images/studio/catalog/16-ultramarino.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/16-colores.jpg', isDarkCard: false },
      { name: 'Verde Azulado', hex: '#63B6B0', image: '/images/studio/catalog/16-verde-azulado.jpg', isDarkCard: false },
      { name: 'Rosa', hex: '#E97DB3', image: '/images/studio/catalog/16-rosa.jpg', isDarkCard: false },
      { name: 'Blanco', hex: '#EFEFEF', image: '/images/studio/catalog/16-blanco.jpg', isDarkCard: false },
      { name: 'Negro', hex: '#2B2D32', image: '/images/studio/catalog/16-negro.jpg', isDarkCard: false },
    ],
    conditions: ['Sellado', 'Open Box'],
    variants: [
      { id: '16-ob-128-chip', condition: 'Open Box', storage: '128 GB', sim: 'CHIP', price: 'S/ 2,300', priceNumeric: 2300, label: '128 GB CHIP (OB)' },
      { id: '16-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 2,600', priceNumeric: 2600, label: '256 GB CHIP (OB)' },
      { id: '16-s-128', condition: 'Sellado', storage: '128 GB', sim: 'Por confirmar', price: 'S/ 2,800', priceNumeric: 2800, label: '128 GB (Sellado)' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,300',
    priceNote: 'Open Box desde S/ 2,300 · Nuevo Sellado S/ 2,800',
    specs: {
      display: '6.1" Super Retina XDR OLED · Dynamic Island',
      chip: 'Chip A18 · Apple Intelligence',
      camera: 'Sistema dual Fusion de 48 MP + teleobjetivo 2x',
      battery: 'Hasta 22 h de reproducción de video · USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Revisión completa en mostrador antes de cancelar el saldo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },

  /* ===================== SERIE 15 ===================== */
  {
    id: 'iphone-15-pro-max',
    series: 'Serie 15',
    name: 'iPhone 15 Pro Max',
    eyebrow: 'Titanio · Zoom 5x',
    eyebrowTone: 'violet',
    tagline: 'Chasis de titanio aeroespacial, Chip A17 Pro, USB-C rápido y teleobjetivo 5x.',
    image: '/images/studio/catalog/15pro-natural.jpg',
    cardBackdrop: '#000000',
    isDarkCard: true,
    finishes: [
      { name: 'Titanio Natural', hex: '#AEA9A0', image: '/images/studio/catalog/15pro-natural.jpg', isDarkCard: true },
      { name: 'Titanio Azul', hex: '#404A5E', image: '/images/studio/catalog/15pro-azul.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/15pro-colores.jpg', isDarkCard: false },
      { name: 'Titanio Blanco', hex: '#E3E2DF', image: '/images/studio/catalog/15pro-blanco.jpg', isDarkCard: false },
      { name: 'Titanio Negro', hex: '#2A2B2E', image: '/images/studio/catalog/15pro-negro.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '15pm-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM', price: 'S/ 2,800', priceNumeric: 2800, label: '256 GB eSIM' },
      { id: '15pm-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 3,000', priceNumeric: 3000, label: '256 GB CHIP' },
      { id: '15pm-ob-512-chip', condition: 'Open Box', storage: '512 GB', sim: 'CHIP', price: 'S/ 3,300', priceNumeric: 3300, label: '512 GB CHIP' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,800',
    priceNote: 'Open Box · 256 GB o 512 GB (eSIM / CHIP)',
    specs: {
      display: '6.7" Super Retina XDR ProMotion 120 Hz · Always-On',
      chip: 'Chip A17 Pro · Apple Intelligence',
      camera: 'Triple cámara Pro 48 MP + Teleobjetivo tetraprisma 5x',
      battery: 'Hasta 29 h de reproducción de video · USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Revisión de batería, cámaras, Face ID e IMEI en vivo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-15-pro',
    series: 'Serie 15',
    name: 'iPhone 15 Pro',
    eyebrow: 'Titanio · A17 Pro',
    eyebrowTone: 'violet',
    tagline: 'Ligero en titanio de 6.1", botón de Acción, USB-C y triple cámara Pro de 48 MP.',
    image: '/images/studio/catalog/15pro-azul.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Titanio Azul', hex: '#404A5E', image: '/images/studio/catalog/15pro-azul.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/15pro-colores.jpg', isDarkCard: false },
      { name: 'Titanio Natural', hex: '#AEA9A0', image: '/images/studio/catalog/15pro-natural.jpg', isDarkCard: true },
      { name: 'Titanio Blanco', hex: '#E3E2DF', image: '/images/studio/catalog/15pro-blanco.jpg', isDarkCard: false },
      { name: 'Titanio Negro', hex: '#2A2B2E', image: '/images/studio/catalog/15pro-negro.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '15p-ob-128', condition: 'Open Box', storage: '128 GB', sim: 'Por confirmar', price: 'S/ 2,500', priceNumeric: 2500, label: '128 GB' },
      { id: '15p-ob-256', condition: 'Open Box', storage: '256 GB', sim: 'Por confirmar', price: 'S/ 2,800', priceNumeric: 2800, label: '256 GB' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,500',
    priceNote: 'Open Box · Consulta colores y versión SIM',
    specs: {
      display: '6.1" Super Retina XDR ProMotion 120 Hz · Always-On',
      chip: 'Chip A17 Pro · Apple Intelligence',
      camera: 'Triple cámara Pro 48 MP + Teleobjetivo 3x',
      battery: 'Hasta 23 h de reproducción de video · USB-C',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Revisión presencial completa en Galería Center',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-15-plus',
    series: 'Serie 15',
    name: 'iPhone 15 Plus',
    eyebrow: 'Pantalla 6.7" · Batería',
    eyebrowTone: 'subtle',
    tagline: 'Pantalla grande de 6.7 pulgadas y batería destacada con CHIP físico.',
    image: '/images/studio/catalog/15-colores.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/15-colores.jpg', isDarkCard: false },
      { name: 'Negro / Rosa', hex: '#E8AFC7', image: '/images/studio/catalog/15-negro-rosa.jpg', isDarkCard: false },
      { name: 'Azul', hex: '#9EC5E8', image: '/images/studio/catalog/15-azul.jpg', isDarkCard: false },
      { name: 'Verde', hex: '#B9DBC2', image: '/images/studio/catalog/15-verde.jpg', isDarkCard: false },
      { name: 'Amarillo', hex: '#F3E5A8', image: '/images/studio/catalog/15-amarillo.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '15pl-ob-128-chip', condition: 'Open Box', storage: '128 GB', sim: 'CHIP', price: 'S/ 2,400', priceNumeric: 2400, label: '128 GB CHIP' },
      { id: '15pl-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 2,600', priceNumeric: 2600, label: '256 GB CHIP' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,400',
    priceNote: 'Open Box · CHIP físico · Consulta colores disponibles',
    specs: {
      display: '6.7" Super Retina XDR · Dynamic Island',
      chip: 'Chip A16 Bionic',
      camera: 'Doble cámara 48 MP + Ultra gran angular',
      battery: 'Hasta 26 h de reproducción de video · USB-C',
      connectivity: '5G libre · Versión CHIP físico',
      verification: 'Batería, Face ID e IMEI OSIPTEL verificados en mostrador',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-15',
    series: 'Serie 15',
    name: 'iPhone 15',
    eyebrow: 'Sellado y Open Box',
    eyebrowTone: 'violet',
    tagline: 'USB-C, Dynamic Island y cámara de 48 MP en versión Sellada u Open Box.',
    image: '/images/studio/catalog/15-negro-rosa.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Negro / Rosa', hex: '#2F3136', image: '/images/studio/catalog/15-negro-rosa.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/15-colores.jpg', isDarkCard: false },
      { name: 'Azul', hex: '#9EC5E8', image: '/images/studio/catalog/15-azul.jpg', isDarkCard: false },
      { name: 'Verde', hex: '#B9DBC2', image: '/images/studio/catalog/15-verde.jpg', isDarkCard: false },
      { name: 'Amarillo', hex: '#F3E5A8', image: '/images/studio/catalog/15-amarillo.jpg', isDarkCard: false },
    ],
    conditions: ['Sellado', 'Open Box'],
    variants: [
      { id: '15-ob-128-chip', condition: 'Open Box', storage: '128 GB', sim: 'CHIP', price: 'S/ 1,850', priceNumeric: 1850, label: '128 GB CHIP (OB)' },
      { id: '15-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 2,200', priceNumeric: 2200, label: '256 GB CHIP (OB)' },
      { id: '15-s-128', condition: 'Sellado', storage: '128 GB', sim: 'Por confirmar', price: 'S/ 2,599', priceNumeric: 2599, label: '128 GB (Sellado)' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 1,850',
    priceNote: 'Open Box desde S/ 1,850 · Nuevo Sellado S/ 2,599',
    specs: {
      display: '6.1" Super Retina XDR · Dynamic Island',
      chip: 'Chip A16 Bionic',
      camera: 'Sistema dual 48 MP con teleobjetivo 2x',
      battery: 'Autonomía para todo el día · Puerto USB-C',
      connectivity: '5G libre · CHIP en Open Box · OSIPTEL verificado',
      verification: 'Probado en vivo contigo antes de cancelar el saldo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio templado', 'Case protector'],
  },

  /* ===================== SERIE 14 ===================== */
  {
    id: 'iphone-14-pro-max',
    series: 'Serie 14',
    name: 'iPhone 14 Pro Max',
    eyebrow: 'Más buscado',
    eyebrowTone: 'violet',
    tagline: 'Pantalla de 6.7" ProMotion 120 Hz, 3 cámaras Pro y Dynamic Island.',
    image: '/images/studio/catalog/14pro-morado.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Morado Oscuro', hex: '#594F63', image: '/images/studio/catalog/14pro-morado.jpg', isDarkCard: false },
      { name: 'Oro', hex: '#E3D0A8', image: '/images/studio/catalog/14pro-oro.jpg', isDarkCard: false },
      { name: 'Negro Espacial', hex: '#28282B', image: '/images/studio/catalog/14pro-negro.jpg', isDarkCard: false },
      { name: 'Plata', hex: '#E2E4E7', image: '/images/studio/catalog/14pro-plata.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '14pm-ob-128-esim', condition: 'Open Box', storage: '128 GB', sim: 'eSIM (USA)', price: 'S/ 2,300', priceNumeric: 2300, label: '128 GB eSIM (USA)' },
      { id: '14pm-ob-128-chip', condition: 'Open Box', storage: '128 GB', sim: 'CHIP', price: 'S/ 2,400', priceNumeric: 2400, label: '128 GB CHIP' },
      { id: '14pm-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM (USA)', price: 'S/ 2,500', priceNumeric: 2500, label: '256 GB eSIM (USA)' },
      { id: '14pm-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 2,600', priceNumeric: 2600, label: '256 GB CHIP' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 2,300',
    priceNote: 'Open Box · eSIM (USA) o CHIP físico',
    specs: {
      display: '6.7" Super Retina XDR ProMotion 120 Hz · Always-On',
      chip: 'Chip A16 Bionic',
      camera: 'Triple cámara Pro de 48 MP + ProRAW / Modo Acción',
      battery: 'Gran duración de batería · Carga MagSafe',
      connectivity: '5G libre · eSIM (USA) o CHIP · Lista Blanca OSIPTEL',
      verification: 'Revisión completa de cámaras, batería y Face ID en tienda',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable Lightning', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-14-pro',
    series: 'Serie 14',
    name: 'iPhone 14 Pro',
    eyebrow: 'Calidad-Precio Pro',
    eyebrowTone: 'violet',
    tagline: 'Triple cámara Pro de 48 MP y 120 Hz en el tamaño ideal de 6.1 pulgadas.',
    image: '/images/studio/catalog/14pro-oro.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Oro', hex: '#E3D0A8', image: '/images/studio/catalog/14pro-oro.jpg', isDarkCard: false },
      { name: 'Morado Oscuro', hex: '#594F63', image: '/images/studio/catalog/14pro-morado.jpg', isDarkCard: false },
      { name: 'Negro Espacial', hex: '#28282B', image: '/images/studio/catalog/14pro-negro.jpg', isDarkCard: false },
      { name: 'Plata', hex: '#E2E4E7', image: '/images/studio/catalog/14pro-plata.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '14p-ob-128-esim', condition: 'Open Box', storage: '128 GB', sim: 'eSIM (USA)', price: 'S/ 1,900', priceNumeric: 1900, label: '128 GB eSIM (USA)' },
      { id: '14p-ob-128-chip', condition: 'Open Box', storage: '128 GB', sim: 'CHIP', price: 'S/ 2,000', priceNumeric: 2000, label: '128 GB CHIP' },
      { id: '14p-ob-256-esim', condition: 'Open Box', storage: '256 GB', sim: 'eSIM (USA)', price: 'S/ 2,200', priceNumeric: 2200, label: '256 GB eSIM (USA)' },
      { id: '14p-ob-256-chip', condition: 'Open Box', storage: '256 GB', sim: 'CHIP', price: 'S/ 2,400', priceNumeric: 2400, label: '256 GB CHIP' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 1,900',
    priceNote: 'Open Box · eSIM (USA) o CHIP físico',
    specs: {
      display: '6.1" Super Retina XDR ProMotion 120 Hz · Dynamic Island',
      chip: 'Chip A16 Bionic',
      camera: 'Triple cámara Pro de 48 MP',
      battery: 'Rendimiento optimizado todo el día',
      connectivity: '5G libre · eSIM (USA) o CHIP · OSIPTEL verificado',
      verification: 'Piezas originales y prueba en vivo en mostrador IVOX',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable Lightning', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-14-plus',
    series: 'Serie 14',
    name: 'iPhone 14 Plus',
    eyebrow: 'Pantalla 6.7"',
    eyebrowTone: 'subtle',
    tagline: 'Gran pantalla OLED de 6.7 pulgadas y batería duradera a precio accesible.',
    image: '/images/studio/catalog/14-morado.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Morado', hex: '#D4C8E8', image: '/images/studio/catalog/14-morado.jpg', isDarkCard: false },
      { name: 'Azul', hex: '#9BB7D4', image: '/images/studio/catalog/14-azul.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/14-colores.jpg', isDarkCard: false },
      { name: 'Medianoche', hex: '#262930', image: '/images/studio/catalog/14-medianoche.jpg', isDarkCard: false },
      { name: 'Blanco Estelar', hex: '#EFECE6', image: '/images/studio/catalog/14-blanco.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '14pl-ob-128-chip', condition: 'Open Box', storage: '128 GB', sim: 'CHIP', price: 'S/ 1,800', priceNumeric: 1800, label: '128 GB CHIP' },
    ],
    pricePrefix: '',
    priceLabel: 'S/ 1,800',
    priceNote: 'Open Box · 128 GB · CHIP físico',
    specs: {
      display: '6.7" Super Retina XDR OLED',
      chip: 'Chip A15 Bionic (GPU 5 núcleos)',
      camera: 'Sistema dual avanzado de 12 MP + Modo Acción',
      battery: 'Excelente duración para jornadas largas',
      connectivity: '5G libre · Versión CHIP físico · OSIPTEL',
      verification: 'Validación presencial antes de cancelar el saldo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable Lightning', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-14',
    series: 'Serie 14',
    name: 'iPhone 14',
    eyebrow: 'Mejor ingreso 14',
    eyebrowTone: 'subtle',
    tagline: 'Rápido, ligero y con video 4K Dolby Vision al mejor precio de la Serie 14.',
    image: '/images/studio/catalog/14-azul.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Azul', hex: '#9BB7D4', image: '/images/studio/catalog/14-azul.jpg', isDarkCard: false },
      { name: 'Morado', hex: '#D4C8E8', image: '/images/studio/catalog/14-morado.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/14-colores.jpg', isDarkCard: false },
      { name: 'Medianoche', hex: '#262930', image: '/images/studio/catalog/14-medianoche.jpg', isDarkCard: false },
      { name: 'Blanco Estelar', hex: '#EFECE6', image: '/images/studio/catalog/14-blanco.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '14-ob-128', condition: 'Open Box', storage: '128 GB', sim: 'Por confirmar', price: 'S/ 1,550', priceNumeric: 1550, label: '128 GB' },
      { id: '14-ob-256', condition: 'Open Box', storage: '256 GB', sim: 'Por confirmar', price: 'S/ 1,800', priceNumeric: 1800, label: '256 GB' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 1,550',
    priceNote: 'Open Box · Consulta versión SIM y colores',
    specs: {
      display: '6.1" Super Retina XDR OLED',
      chip: 'Chip A15 Bionic (GPU 5 núcleos)',
      camera: 'Doble cámara 12 MP con Photonic Engine',
      battery: 'Hasta 20 h de reproducción de video',
      connectivity: '5G libre · Lista Blanca OSIPTEL',
      verification: 'Revisión de 12 puntos en mostrador IVOX',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable Lightning', 'Mica de vidrio templado', 'Case protector'],
  },

  /* ===================== SERIE 13 ===================== */
  {
    id: 'iphone-13-pro-max',
    series: 'Serie 13',
    name: 'iPhone 13 Pro Max',
    eyebrow: 'Favorito en Open Box',
    eyebrowTone: 'violet',
    tagline: 'Pantalla de 6.7" 120 Hz, 3 cámaras Pro y una batería legendaria.',
    image: '/images/studio/catalog/13pm-azul-sierra.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Azul Sierra', hex: '#9BB5CE', image: '/images/studio/catalog/13pm-azul-sierra.jpg', isDarkCard: false },
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/13pm-colores.jpg', isDarkCard: false },
      { name: 'Grafito', hex: '#46454A', image: '/images/studio/catalog/13pm-grafito.jpg', isDarkCard: false },
      { name: 'Oro', hex: '#E3CFA6', image: '/images/studio/catalog/13pm-oro.jpg', isDarkCard: false },
      { name: 'Plata', hex: '#E8EAEB', image: '/images/studio/catalog/13pm-plata.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '13pm-ob-128', condition: 'Open Box', storage: '128 GB', sim: 'Por confirmar', price: 'S/ 1,900', priceNumeric: 1900, label: '128 GB' },
      { id: '13pm-ob-256', condition: 'Open Box', storage: '256 GB', sim: 'Por confirmar', price: 'S/ 2,300', priceNumeric: 2300, label: '256 GB' },
    ],
    pricePrefix: 'Desde',
    priceLabel: 'S/ 1,900',
    priceNote: 'Open Box · Consulta colores y tipo de SIM',
    specs: {
      display: '6.7" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip A15 Bionic (GPU 5 núcleos)',
      camera: 'Triple cámara Pro 12 MP con Modo Cine y Macro',
      battery: 'Hasta 28 h de reproducción de video',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Batería, Face ID e IMEI revisados en vivo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable Lightning', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-13-pro',
    series: 'Serie 13',
    name: 'iPhone 13 Pro',
    eyebrow: 'Precio actualizado',
    eyebrowTone: 'violet',
    tagline: 'Formato compacto de 6.1" con pantalla ProMotion 120 Hz y 3 cámaras Pro.',
    image: '/images/studio/catalog/13pro-linea.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/13pro-linea.jpg', isDarkCard: false },
      { name: 'Azul Sierra', hex: '#9BB5CE', image: '/images/studio/catalog/13pm-azul-sierra.jpg', isDarkCard: false },
      { name: 'Grafito', hex: '#46454A', image: '/images/studio/catalog/13pm-grafito.jpg', isDarkCard: false },
      { name: 'Oro', hex: '#E3CFA6', image: '/images/studio/catalog/13pm-oro.jpg', isDarkCard: false },
      { name: 'Plata', hex: '#E8EAEB', image: '/images/studio/catalog/13pm-plata.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '13p-base', condition: 'Open Box', storage: 'Por confirmar', sim: 'Por confirmar', price: 'S/ 1,700', priceNumeric: 1700, label: 'Consultar capacidad' },
    ],
    pricePrefix: '',
    priceLabel: 'S/ 1,700',
    priceNote: 'Open Box · Consulta capacidad, colores y SIM hoy',
    specs: {
      display: '6.1" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip A15 Bionic (GPU 5 núcleos)',
      camera: 'Triple cámara Pro 12 MP con macro y Teleobjetivo 3x',
      battery: 'Hasta 22 h de reproducción de video',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Revisión presencial de batería, cámaras e IMEI',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable Lightning', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-13',
    series: 'Serie 13',
    name: 'iPhone 13',
    eyebrow: 'Ideal para empezar',
    eyebrowTone: 'subtle',
    tagline: 'Excelente cámara doble, buen rendimiento y el precio de entrada más accesible.',
    image: '/images/studio/catalog/13-colores.jpg',
    cardBackdrop: '#FFFFFF',
    isDarkCard: false,
    finishes: [
      { name: 'Todos los colores', hex: '#A855F7', image: '/images/studio/catalog/13-colores.jpg', isDarkCard: false },
      { name: 'Rosa', hex: '#F3D1DA', image: '/images/studio/catalog/13-rosa.jpg', isDarkCard: false },
      { name: 'Azul', hex: '#276787', image: '/images/studio/catalog/13-azul.jpg', isDarkCard: false },
      { name: 'Medianoche', hex: '#232830', image: '/images/studio/catalog/13-medianoche.jpg', isDarkCard: false },
      { name: 'Blanco Estelar', hex: '#F1EFEA', image: '/images/studio/catalog/13-blanco.jpg', isDarkCard: false },
    ],
    conditions: ['Open Box'],
    variants: [
      { id: '13-base', condition: 'Por confirmar', storage: 'Por confirmar', sim: 'Por confirmar', price: 'S/ 1,450', priceNumeric: 1450, label: 'Consultar versión' },
    ],
    pricePrefix: '',
    priceLabel: 'S/ 1,450',
    priceNote: 'Consulta capacidad, condición y SIM disponibles',
    specs: {
      display: '6.1" Super Retina XDR OLED',
      chip: 'Chip A15 Bionic',
      camera: 'Sistema dual diagonal 12 MP + Modo Cine',
      battery: 'Hasta 19 h de reproducción de video',
      connectivity: '5G libre · Lista Blanca OSIPTEL Perú',
      verification: 'Probado en tienda antes de cancelar el saldo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable Lightning', 'Mica de vidrio templado', 'Case protector'],
  },
];

export const DISCOVER_CARDS: DiscoverCard[] = [
  {
    id: 'disc-osiptel',
    category: 'Legalidad OSIPTEL',
    headline: '100% legales. Cero bloqueos, jamás.',
    image: '/images/studio/feature-osiptel-chip.jpg',
    theme: 'dark',
    modalTitle: 'Equipos registrados en Lista Blanca OSIPTEL',
    modalLead:
      'En Perú, comprar un iPhone informal en redes puede terminar con tu IMEI bloqueado a los pocos días. En IVOX PHONE cada equipo se valida frente a ti antes de cancelar el saldo en tienda.',
    bullets: [
      {
        title: 'Consulta oficial de IMEI en vivo',
        desc: 'Ingresamos el IMEI real del equipo en los registros oficiales contigo en mostrador para confirmar que está limpio y apto para cualquier operador peruano.',
      },
      {
        title: 'Número de serie oficial Apple',
        desc: 'Verificamos autenticidad, modelo exacto y estado de cobertura directamente en el portal oficial de Apple.',
      },
      {
        title: 'Sin cuentas iCloud ni bloqueos MDM',
        desc: 'Todos los equipos se entregan 100% libres de fábrica, sin ataduras de operadores extranjeros ni perfiles corporativos.',
      },
    ],
    footnote: 'Validación presencial gratuita en Galería Center, Jesús María.',
  },
  {
    id: 'disc-openbox',
    category: 'Sellados y Open Box',
    headline: 'Revisados contigo en vivo en mostrador.',
    image: '/images/studio/catalog/discover-openbox-lineup.jpg',
    theme: 'light',
    modalTitle: 'Transparencia total: Sellados de fábrica y Open Box grado A+',
    modalLead:
      'Te explicamos con total honestidad la diferencia entre un equipo Sellado y un Open Box para que elijas exactamente lo que mejor se ajusta a tu presupuesto.',
    bullets: [
      {
        title: 'Equipos 100% Sellados',
        desc: 'Caja intacta con precintos originales de fábrica, cero ciclos de carga y primer encendido hecho por tus propias manos.',
      },
      {
        title: 'Open Box seleccionados',
        desc: 'Equipos originales de exhibición o caja abierta en estética impecable, revisados punto por punto (piezas originales, True Tone, Face ID, micrófonos y cámaras).',
      },
      {
        title: 'Checklist de 12 pruebas en mostrador',
        desc: 'Tienes todo el tiempo que necesites para probar tu iPhone con tu propio chip antes de cancelar el saldo restante.',
      },
    ],
  },
  {
    id: 'disc-anti-scam',
    category: 'Reserva Segura · 50%',
    headline: 'Reserva con 50% de adelanto. Saldo en tienda.',
    image: '/images/studio/feature-camera-macro.jpg',
    theme: 'dark',
    modalTitle: 'Reserva segura con 50% de adelanto y saldo contra entrega en tienda',
    modalLead:
      'Para separar tu iPhone y asegurar disponibilidad real, trabajamos únicamente con un adelanto del 50% de reserva. El 50% restante lo cancelas en persona al probar tu equipo en nuestra tienda física.',
    bullets: [
      {
        title: 'Separa tu modelo con el 50% de adelanto',
        desc: 'Confirmas stock por WhatsApp oficial (+51 936 148 252) y reservas el modelo, capacidad y color que elegiste con el 50%.',
      },
      {
        title: 'El 50% restante lo cancelas al revisar tu iPhone',
        desc: 'En Galería Center revisas cámaras, estética, señal, batería e IMEI OSIPTEL frente a ti y recién cancelas el saldo restante.',
      },
      {
        title: 'Tienda física real y trato cercano',
        desc: 'Lucía y el equipo de IVOX PHONE te atienden cara a cara en Jesús María con garantía directa y precios claros del mercado.',
      },
    ],
  },
  {
    id: 'disc-gifts',
    category: 'Accesorios de Regalo',
    headline: 'Sale listo para usar desde el minuto uno.',
    image: '/images/studio/discover-gift-bundle-dark.jpg',
    theme: 'dark',
    modalTitle: 'Pack de accesorios de regalo incluido con tu iPhone',
    modalLead:
      'Olvídate de salir buscando cargador, mica y funda aparte. Tu iPhone sale protegido y listo para usar desde el primer segundo.',
    bullets: [
      {
        title: 'Carga rápida lista',
        desc: 'Incluye cubo de carga y cable compatible según el modelo y la promoción vigente del día.',
      },
      {
        title: 'Protección inmediata instalada',
        desc: 'Te llevas mica de vidrio templado y case protector para cuidar tu pantalla y cámaras desde que sales de la galería.',
      },
      {
        title: 'Presentación oficial IVOX',
        desc: 'Entregado en nuestra bolsa negra mate oficial IVOX, ideal si es un regalo especial.',
      },
    ],
  },
  {
    id: 'disc-store',
    category: 'Tienda Física Real',
    headline: 'Garantía directa en Galería Center.',
    image: '/images/store/tienda_interior_bolsa_ivox.jpg',
    theme: 'dark',
    modalTitle: 'Sabes exactamente dónde encontrarnos antes y después de tu compra',
    modalLead:
      'No somos una cuenta anónima que desaparece tras venderte. Atendemos presencialmente en Galería Center (Stand 125), Jesús María, Lima.',
    bullets: [
      {
        title: 'Garantía real con rostro y dirección',
        desc: 'Si tienes cualquier duda sobre configuración, migración desde Android o garantía, vuelves directo a nuestro mostrador.',
      },
      {
        title: 'Migración de datos asistida',
        desc: 'Te orientamos para pasar tus fotos, WhatsApp y contactos desde tu equipo anterior (iPhone o Android) sin estrés.',
      },
      {
        title: 'Ubicación céntrica y segura',
        desc: 'Stand 125 · Jr. Mariscal Luzuriaga 355, a solo 1 cuadra de Metro de Garzón y cruce con Av. Arnaldo Márquez.',
      },
    ],
  },
  {
    id: 'disc-clients',
    category: 'Comunidad IVOX',
    headline: 'Clientes felices todos los días.',
    image: '/images/store/cliente_feliz_entrega_inmediata.jpg',
    imageLayout: 'below-header',
    theme: 'dark',
    modalTitle: 'Entregas presenciales reales en Jesús María',
    modalLead:
      'Cientos de compradores ya eligieron dar el salto a su próximo iPhone en IVOX PHONE y comparten sus entregas diarias en nuestras redes oficiales.',
    bullets: [
      {
        title: 'Entregas en video sin filtros',
        desc: 'Mira nuestras entregas diarias reales en TikTok (@ivoxphoneoficial) e Instagram (@ivoxphone_oficial).',
      },
      {
        title: 'Stock inmediato sin semanas de espera',
        desc: 'Confirmas disponibilidad por WhatsApp y ese mismo día vienes a probarlo y llevártelo.',
      },
      {
        title: 'Asesoría posventa real',
        desc: 'Seguimos contigo después de la entrega para ayudarte a cuidar la salud de tu batería y sacarle el jugo a tu cámara.',
      },
    ],
  },
];

export const SAFE_PURCHASE_STEPS: AccordionStep[] = [
  {
    id: 'step-live-check',
    title: 'Revisión en vivo en mostrador',
    description:
      'Antes de cancelar el 50% restante, revisamos contigo el equipo en persona: consulta oficial de IMEI en lista blanca OSIPTEL, número de serie en Apple, salud de batería, cámaras, Face ID, True Tone y prueba real con tu chip.',
    caption: 'Galería Center · Stand 125',
    captionSub: 'Jr. Mariscal Luzuriaga 355, Jesús María',
    image: '/images/store/fachada_galeria_center_real.jpg',
    layout: 'landscape-fill',
  },
  {
    id: 'step-gallery',
    title: 'Entrega inmediata en Galería Center',
    description:
      'Reserva tu equipo con solo el 50% de adelanto y ven a recogerlo en Galería Center (Stand 125), Jr. Mariscal Luzuriaga 355, Jesús María, Lima 15072. Cancelas el saldo al probarlo y sales con tus accesorios de regalo.',
    caption: 'Entrega presencial en tienda',
    captionSub: '100% originales con accesorios de regalo incluidos',
    image: '/images/studio/handover-galeria-center.jpg',
    layout: 'landscape-fill',
    ctaLabel: 'Abrir en Google Maps',
    ctaHref:
      'https://www.google.com/maps/search/?api=1&query=Jr.+Mariscal+Luzuriaga+355,+Lima+15072/@-12.0747624,-77.0500902,20z',
  },
  {
    id: 'step-route',
    title: 'A 1 cuadra de Metro de Garzón',
    description:
      'Llegar es facilísimo desde cualquier punto de Lima: estamos caminando a solo 2 minutos de Metro de Garzón, en el cruce con Av. Arnaldo Márquez y muy cerca de la Parroquia San José de Jesús María.',
    caption: 'Ruta peatonal directa',
    captionSub: '2 minutos caminando desde Metro de Garzón',
    image: '/images/maps/mapa_ruta_desde_metro_garzon.png',
    layout: 'landscape-fill',
    ctaLabel: 'Ver ruta en Google Maps',
    ctaHref:
      'https://www.google.com/maps/search/?api=1&query=Jr.+Mariscal+Luzuriaga+355,+Lima+15072/@-12.0747624,-77.0500902,20z',
  },
];
