export type ConditionFilter = 'Todos' | 'Sellados' | 'Open Box';

export interface ProductFinish {
  name: string;
  hex: string;
  image: string;
  isDarkCard?: boolean;
}

export interface IphoneModel {
  id: string;
  name: string;
  eyebrow?: string;
  eyebrowTone?: 'new' | 'violet' | 'subtle';
  tagline: string;
  image: string;
  cardBackdrop: string;
  isDarkCard?: boolean;
  finishes: ProductFinish[];
  conditions: ('Sellado' | 'Open Box')[];
  storages: string[];
  priceLabel: string;
  priceNote: string;
  tier: 'Pro / Pro Max' | 'Ultradelgado' | 'Calidad-Precio' | 'Entrada / Compacto';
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
  targetModelId?: string;
  action?: 'scroll-model' | 'open-compare' | 'scroll-gifts' | 'filter-openbox';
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
  modelId?: string;
  imagePosition?: string;
}

export interface DiscoverCard {
  id: string;
  category: string;
  headline: string;
  image: string;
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
    id: 'ch-18-pro',
    label: 'iPhone 18 Pro Max',
    badge: 'Nuevo',
    thumbnail: '/images/studio/card-18-pro.jpg',
    targetModelId: 'iphone-18-pro-max',
    action: 'scroll-model',
  },
  {
    id: 'ch-17-pro',
    label: 'iPhone 17 Pro Max',
    badge: 'Stock hoy',
    thumbnail: '/images/studio/card-17-pro.jpg',
    targetModelId: 'iphone-17-pro-max',
    action: 'scroll-model',
  },
  {
    id: 'ch-air',
    label: 'iPhone Air',
    thumbnail: '/images/studio/card-iphone-air.jpg',
    targetModelId: 'iphone-air',
    action: 'scroll-model',
  },
  {
    id: 'ch-17',
    label: 'iPhone 17',
    thumbnail: '/images/studio/card-iphone-17.jpg',
    targetModelId: 'iphone-17',
    action: 'scroll-model',
  },
  {
    id: 'ch-16',
    label: 'iPhone 16',
    thumbnail: '/images/studio/card-iphone-16.jpg',
    targetModelId: 'iphone-16',
    action: 'scroll-model',
  },
  {
    id: 'ch-openbox',
    label: 'Open Box',
    badge: '90%+ bat.',
    thumbnail: '/images/studio/card-iphone-15.jpg',
    action: 'filter-openbox',
  },
  {
    id: 'ch-gifts',
    label: 'Regalos IVOX',
    thumbnail: '/images/studio/essentials-gift-kit.jpg',
    action: 'scroll-gifts',
  },
  {
    id: 'ch-compare',
    label: 'Comparar',
    thumbnail: '/images/studio/hero-iphone-17-studio.jpg',
    action: 'open-compare',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-18-pro',
    tabLabel: 'iPhone 18 Pro Max',
    modelName: 'iPhone 18 Pro Max',
    headline: 'El Pro va por más. Ya disponible en IVOX.',
    badgeText: 'Sellado · Lista Blanca OSIPTEL · Ref. S/ 5,900',
    primaryCta: 'Cotizar ahora',
    secondaryCta: 'Más información',
    image: '/images/studio/hero-iphone-18-pro.jpg',
    theme: 'dark',
    modelId: 'iphone-18-pro-max',
    imagePosition: 'object-center',
  },
  {
    id: 'slide-17-pro',
    tabLabel: 'iPhone 17 Pro Max',
    modelName: 'iPhone 17 Pro Max',
    headline: 'Original, legal y con entrega inmediata hoy.',
    badgeText: 'Sellado y Open Box · Desde S/ 4,600 · Accesorios de regalo',
    primaryCta: 'Cotizar por WhatsApp',
    secondaryCta: 'Ver ficha',
    image: '/images/studio/hero-iphone-17-studio.jpg',
    theme: 'light',
    modelId: 'iphone-17-pro-max',
    imagePosition: 'object-bottom',
  },
  {
    id: 'slide-ivox-store',
    tabLabel: 'Tienda Física',
    modelName: 'IVOX PHONE',
    headline: 'Pruébalo en persona en Galería Center.',
    badgeText: 'Jr. Mariscal Luzuriaga 355, Jesús María · Cero pagos adelantados',
    primaryCta: 'Cómo llegar',
    secondaryCta: 'Ver catálogo',
    image: '/images/store/portada_03_minimalista_lujo.jpg',
    theme: 'dark',
    imagePosition: 'object-[50%_72%]',
  },
];

export const IPHONE_MODELS: IphoneModel[] = [
  {
    id: 'iphone-18-pro-max',
    name: 'iPhone 18 Pro Max',
    eyebrow: 'Nuevo',
    eyebrowTone: 'new',
    tagline: 'El iPhone con mejor rendimiento y cámara Pro, con entrega inmediata en tienda.',
    image: '/images/studio/card-18-pro.jpg',
    cardBackdrop: 'linear-gradient(180deg, #26171B 0%, #6D5056 100%)',
    isDarkCard: true,
    finishes: [
      { name: 'Borgoña', hex: '#54212C', image: '/images/studio/finishes/18pro-borgona.jpg', isDarkCard: true },
      { name: 'Glaciar', hex: '#C6D9E8', image: '/images/studio/finishes/18pro-glaciar.jpg', isDarkCard: false },
      { name: 'Plata', hex: '#E3E4E6', image: '/images/studio/finishes/18pro-plata.jpg', isDarkCard: false },
      { name: 'Negro Titanio', hex: '#232325', image: '/images/studio/finishes/18pro-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado'],
    storages: ['256 GB', '512 GB', '1 TB'],
    priceLabel: 'Ref. S/ 5,900',
    priceNote: 'Caja sellada · Incluye accesorios de regalo',
    tier: 'Pro / Pro Max',
    specs: {
      display: '6.9" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip A20 Pro con Apple Intelligence',
      camera: 'Sistema Pro Fusion triple de 48 MP + Control de Cámara',
      battery: 'Hasta 35 h de reproducción de video · USB-C',
      connectivity: '5G libre de fábrica · Lista Blanca OSIPTEL',
      verification: 'Serie verificable en checkcoverage.apple.com en mostrador',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C trenzado', 'Mica de vidrio templado', 'Case protector'],
  },
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    eyebrow: 'Más pedido',
    eyebrowTone: 'violet',
    tagline: 'Potencia Pro en titanio con la mejor relación precio-prestaciones de gama alta.',
    image: '/images/studio/card-17-pro.jpg',
    cardBackdrop: 'linear-gradient(180deg, #EAE1D6 0%, #F7F5F2 100%)',
    finishes: [
      { name: 'Titanio Desierto', hex: '#C7B299', image: '/images/studio/finishes/17pro-desierto.jpg', isDarkCard: false },
      { name: 'Titanio Natural', hex: '#B9B5AD', image: '/images/studio/finishes/17pro-natural.jpg', isDarkCard: false },
      { name: 'Titanio Blanco', hex: '#F1EFEA', image: '/images/studio/finishes/17pro-blanco.jpg', isDarkCard: false },
      { name: 'Titanio Negro', hex: '#2A2A2D', image: '/images/studio/finishes/17pro-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado', 'Open Box'],
    storages: ['256 GB', '512 GB', '1 TB'],
    priceLabel: 'Ref. S/ 4,600',
    priceNote: 'Sellado disponible · Consulta Open Box hoy',
    tier: 'Pro / Pro Max',
    specs: {
      display: '6.9" Super Retina XDR ProMotion 120 Hz',
      chip: 'Chip A19 Pro de alto rendimiento gráfico',
      camera: 'Triple cámara Pro de 48 MP + Teleobjetivo 5x',
      battery: 'Batería de larga duración todo el día · MagSafe',
      connectivity: '5G desbloqueado · Lista Blanca OSIPTEL Perú',
      verification: 'Prueba completa de Face ID, True Tone e IMEI en vivo',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio', 'Case protector'],
  },
  {
    id: 'iphone-air',
    name: 'iPhone Air',
    eyebrow: 'Ultradelgado',
    eyebrowTone: 'subtle',
    tagline: 'Increíblemente delgado y ligero, con diseño estilizado y potencia fluida.',
    image: '/images/studio/card-iphone-air.jpg',
    cardBackdrop: 'linear-gradient(180deg, #CBE2EC 0%, #F4F8FA 100%)',
    finishes: [
      { name: 'Azul Cielo', hex: '#A9CBE0', image: '/images/studio/finishes/air-azul-cielo.jpg', isDarkCard: false },
      { name: 'Oro Claro', hex: '#EAE0CE', image: '/images/studio/finishes/air-oro-claro.jpg', isDarkCard: false },
      { name: 'Blanco Nube', hex: '#F4F5F7', image: '/images/studio/finishes/air-blanco-nube.jpg', isDarkCard: false },
      { name: 'Negro Espacial', hex: '#1F2024', image: '/images/studio/finishes/air-negro-espacial.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado'],
    storages: ['128 GB', '256 GB', '512 GB'],
    priceLabel: 'Cotizar hoy',
    priceNote: 'Precio diario en soles · Entrega inmediata',
    tier: 'Ultradelgado',
    specs: {
      display: '6.6" OLED ultra-nítida de biseles mínimos',
      chip: 'Chip serie A de última generación',
      camera: 'Cámara Fusion de 48 MP con retratos de estudio',
      battery: 'Optimización inteligente para todo el día',
      connectivity: '5G libre de fábrica · Lista Blanca OSIPTEL',
      verification: 'Sellado de fábrica verificado frente a ti en tienda',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio', 'Case protector'],
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    eyebrow: 'Calidad-Precio',
    eyebrowTone: 'violet',
    tagline: 'Poderoso, resistente y listo para fotos, reels y trabajo sin gastar de más.',
    image: '/images/studio/card-iphone-17.jpg',
    cardBackdrop: 'linear-gradient(180deg, #D9C6EE 0%, #F7F4FB 100%)',
    finishes: [
      { name: 'Lavanda', hex: '#C6AEE3', image: '/images/studio/finishes/17-lavanda.jpg', isDarkCard: false },
      { name: 'Salvia', hex: '#9FB39E', image: '/images/studio/finishes/17-salvia.jpg', isDarkCard: false },
      { name: 'Azul Neblina', hex: '#9AB2C9', image: '/images/studio/finishes/17-azul-neblina.jpg', isDarkCard: false },
      { name: 'Blanco', hex: '#F3F3F5', image: '/images/studio/finishes/17-blanco.jpg', isDarkCard: false },
      { name: 'Negro', hex: '#242529', image: '/images/studio/finishes/17-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado', 'Open Box'],
    storages: ['128 GB', '256 GB', '512 GB'],
    priceLabel: 'Cotizar hoy',
    priceNote: 'Disponible en Sellado y Open Box',
    tier: 'Calidad-Precio',
    specs: {
      display: '6.3" Super Retina XDR brillante al sol',
      chip: 'Chip A19 con soporte completo Apple Intelligence',
      camera: 'Sistema dual Fusion 48 MP + Ultra gran angular macro',
      battery: 'Hasta 27 h de video · Carga rápida USB-C',
      connectivity: '5G libre · Registrado en Lista Blanca OSIPTEL',
      verification: 'Revisión técnica de 12 puntos en mostrador IVOX',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio', 'Case protector'],
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    eyebrow: 'Favorito IVOX',
    eyebrowTone: 'subtle',
    tagline: 'Rendimiento increíble y diseñado para durar años con actualizaciones iOS.',
    image: '/images/studio/card-iphone-16.jpg',
    cardBackdrop: 'linear-gradient(180deg, #98A7E5 0%, #F3F5FD 100%)',
    finishes: [
      { name: 'Ultramarino', hex: '#6378D4', image: '/images/studio/finishes/16-ultramarino.jpg', isDarkCard: false },
      { name: 'Verde Azulado', hex: '#88B4B0', image: '/images/studio/finishes/16-verde-azulado.jpg', isDarkCard: false },
      { name: 'Rosa', hex: '#E8AFC7', image: '/images/studio/finishes/16-rosa.jpg', isDarkCard: false },
      { name: 'Blanco', hex: '#F4F4F6', image: '/images/studio/finishes/16-blanco.jpg', isDarkCard: false },
      { name: 'Negro', hex: '#25262A', image: '/images/studio/finishes/16-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Sellado', 'Open Box'],
    storages: ['128 GB', '256 GB'],
    priceLabel: 'Cotizar hoy',
    priceNote: 'Promoción activa con regalos incluidos',
    tier: 'Calidad-Precio',
    specs: {
      display: '6.1" Super Retina XDR OLED · Ceramic Shield',
      chip: 'Chip A18 con Control de la Cámara y Botón de Acción',
      camera: 'Dual 48 MP Fusion con video espacial 4K Dolby Vision',
      battery: 'Excelente autonomía diaria · Carga USB-C y MagSafe',
      connectivity: '5G libre de operadores · Lista Blanca OSIPTEL',
      verification: 'Verificación de piezas 100% originales en Ajustes iOS',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio', 'Case protector'],
  },
  {
    id: 'iphone-15-pro-openbox',
    name: 'iPhone 15 Pro · Open Box',
    eyebrow: 'Open Box Verificado',
    eyebrowTone: 'violet',
    tagline: 'Estética impecable, titanio aeroespacial y 3 cámaras Pro a precio inteligente.',
    image: '/images/studio/card-iphone-15.jpg',
    cardBackdrop: 'linear-gradient(180deg, #CFD4DC 0%, #F5F6F8 100%)',
    finishes: [
      { name: 'Titanio Natural', hex: '#B7B2A8', image: '/images/studio/finishes/15pro-natural.jpg', isDarkCard: false },
      { name: 'Titanio Azul', hex: '#3D4858', image: '/images/studio/finishes/15pro-azul.jpg', isDarkCard: false },
      { name: 'Titanio Blanco', hex: '#EEECE8', image: '/images/studio/finishes/15pro-blanco.jpg', isDarkCard: false },
      { name: 'Titanio Negro', hex: '#2B2B2E', image: '/images/studio/finishes/15pro-negro.jpg', isDarkCard: true },
    ],
    conditions: ['Open Box'],
    storages: ['128 GB', '256 GB', '512 GB'],
    priceLabel: 'Cotizar hoy',
    priceNote: 'Batería verificada en vivo · Garantía física IVOX',
    tier: 'Entrada / Compacto',
    specs: {
      display: '6.1" ProMotion 120 Hz Always-On Display',
      chip: 'Chip A17 Pro · USB-C velocidad Pro',
      camera: 'Triple cámara Pro 48 MP + ProRAW / ProRes',
      battery: 'Salud de batería auditada en vivo delante de ti',
      connectivity: '5G desbloqueado · IMEI limpio en Lista Blanca OSIPTEL',
      verification: 'Cero piezas genéricas · Prueba libre de iCloud y Face ID',
    },
    includedGifts: ['Cubo de carga 20W', 'Cable USB-C', 'Mica de vidrio', 'Case protector'],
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
      'En Perú, comprar un iPhone informal en redes puede terminar con tu IMEI bloqueado a los pocos días. En IVOX PHONE cada equipo se valida frente a ti antes de que pagues.',
    bullets: [
      {
        title: 'Consulta oficial de IMEI en vivo',
        desc: 'Ingresamos el IMEI real del equipo en los registros oficiales junto contigo en mostrador para confirmar que está limpio y apto para cualquier operador peruano.',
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
    headline: 'Revisados contigo en vivo antes de pagar.',
    image: '/images/studio/feature-openbox-studio.jpg',
    theme: 'light',
    modalTitle: 'Transparencia total: Sellados de fábrica y Open Box grado A+',
    modalLead:
      'Te explicamos con total honestidad la diferencia entre un equipo Sellado y un Open Box para que elijas exactamente lo que mejor calza con tu presupuesto.',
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
        desc: 'Tienes todo el tiempo que necesites para probar tu iPhone con tu propio chip antes de concretar el pago.',
      },
    ],
  },
  {
    id: 'disc-anti-scam',
    category: 'Política Anti-Estafa',
    headline: 'Cero pagos adelantados. Pagas en mostrador.',
    image: '/images/studio/feature-camera-macro.jpg',
    theme: 'dark',
    modalTitle: 'Regla de oro IVOX: nunca yapees por adelantado a desconocidos',
    modalLead:
      'Las ofertas imposibles a mitad de precio en redes suelen ser estafas. En IVOX PHONE compras con calma, cara a cara, en una tienda física establecida.',
    bullets: [
      {
        title: 'Pagas recién cuando el iPhone está en tus manos',
        desc: 'Revisas cámaras, estética, señal, batería e IMEI primero; recién después realizas tu pago seguro en tienda.',
      },
      {
        title: 'Precios claros y reales del mercado',
        desc: 'Te decimos la verdad sobre cada generación y te ayudamos a comparar dos modelos según tu presupuesto real.',
      },
      {
        title: 'Trato cercano sin presión',
        desc: 'Lucía y el equipo de IVOX PHONE te asesoran honestamente para que no pagues de más por funciones que no necesitas.',
      },
    ],
  },
  {
    id: 'disc-gifts',
    category: 'Accesorios de Regalo',
    headline: 'Sale listo para usar desde el minuto uno.',
    image: '/images/store/portada_03_minimalista_lujo.jpg',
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
      'No somos una cuenta anónima que desaparece tras venderte. Atendemos presencialmente en Galería Center, Jesús María, Lima.',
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
        desc: 'Jr. Mariscal Luzuriaga 355, a solo 1 cuadra de Metro de Garzón y cruce con Av. Arnaldo Márquez.',
      },
    ],
  },
  {
    id: 'disc-clients',
    category: 'Comunidad IVOX',
    headline: 'Clientes felices todos los días.',
    image: '/images/store/cliente_feliz_entrega_inmediata.jpg',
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
        title: 'Asesoría post-venta real',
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
      'Antes de pagar un solo sol, revisamos contigo el equipo en persona: consulta oficial de IMEI en lista blanca OSIPTEL, número de serie en Apple, salud de batería, cámaras, Face ID, True Tone y prueba real con tu chip.',
    caption: 'Así llegas a IVOX PHONE',
    captionSub: 'Galería Center · Jr. Mariscal Luzuriaga 355, Jesús María',
    image: '/images/store/ivox_galeria_center_portada.jpg',
    layout: 'portrait-showcase',
  },
  {
    id: 'step-gallery',
    title: 'Entrega inmediata en Galería Center',
    description:
      'Sin pagos por adelantado ni envíos que nunca llegan. Visítanos directamente en Galería Center, Jr. Mariscal Luzuriaga 355, Jesús María, Lima 15072, y sal con tu iPhone protegido y accesorios de regalo en minutos.',
    caption: 'Entrega presencial en tienda',
    captionSub: '100% originales con accesorios de regalo incluidos',
    image: '/images/store/portada_04_ugc_tienda.jpg',
    layout: 'portrait-showcase',
    ctaLabel: 'Abrir en Google Maps',
    ctaHref:
      'https://www.google.com/maps/search/?api=1&query=Galer%C3%ADa+Center+Jr.+Mariscal+Luzuriaga+355+Jes%C3%BAs+Mar%C3%ADa+Lima',
  },
  {
    id: 'step-route',
    title: 'A 1 cuadra de Metro de Garzón',
    description:
      'Llegar es facilísimo desde cualquier punto de Lima: estamos caminando a solo 2 minutos de Metro de Garzón, en el cruce con Av. Arnaldo Márquez y muy cerca de la Parroquia San José de Jesús María.',
    caption: 'Ruta peatonal directa',
    captionSub: '2 minutos caminando desde Metro Garzón',
    image: '/images/maps/mapa_ruta_desde_metro_garzon.png',
    layout: 'landscape-fill',
    ctaLabel: 'Ver ruta en Google Maps',
    ctaHref:
      'https://www.google.com/maps/search/?api=1&query=Galer%C3%ADa+Center+Jr.+Mariscal+Luzuriaga+355+Jes%C3%BAs+Mar%C3%ADa+Lima',
  },
];
