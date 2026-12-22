export interface BrandConfig {
  brandName: string;
  shortName: string;
  slogan: string;
  location: {
    gallery: string;
    address: string;
    district: string;
    city: string;
    postalCode: string;
    country: string;
    fullAddress: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
    landmarks: string[];
  };
  social: {
    tiktokHandle: string;
    tiktokUrl: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  productionFields: {
    whatsappDisplay: string;
    whatsappE164: string;
    isWhatsappPlaceholder: boolean;
    hours: string;
    standNumber: string;
  };
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: 'IVOX PHONE',
  shortName: 'IVOX',
  slogan: 'TU PRÓXIMO iPHONE',
  location: {
    gallery: 'Galería Center',
    address: 'Jr. Mariscal Luzuriaga 355',
    district: 'Jesús María',
    city: 'Lima',
    postalCode: '15072',
    country: 'Perú',
    fullAddress: 'Galería Center, Stand 117 · Jr. Mariscal Luzuriaga 355, Jesús María, Lima 15072',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jr.+Mariscal+Luzuriaga+355,+Lima+15072/@-12.0747624,-77.0500902,20z',
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243.84659271562836!2d-77.05009021081986!3d-12.074762386557376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8e4b177fd73%3A0x3c200a6192594f35!2sJr.%20Mariscal%20Luzuriaga%20355%2C%20Lima%2015072!5e0!3m2!1ses-419!2spe!4v1797633477015!5m2!1ses-419!2spe',
    landmarks: [
      'A 1 cuadra de Metro de Garzón',
      'Cerca de Parroquia San José de Jesús María',
      'Cruce con Av. Arnaldo Márquez',
    ],
  },
  social: {
    tiktokHandle: '@ivoxphoneoficial',
    tiktokUrl: 'https://www.tiktok.com/@ivoxphoneoficial',
    instagramHandle: '@ivoxphone_oficial',
    instagramUrl: 'https://www.instagram.com/ivoxphone_oficial/',
  },
  productionFields: {
    whatsappDisplay: '+51 936 148 252',
    whatsappE164: '51936148252',
    isWhatsappPlaceholder: false,
    hours: 'Lunes a Sábado · Confirmar horario en tienda',
    standNumber: 'Stand 117 · Galería Center',
  },
};

export interface WhatsappQuoteParams {
  model?: string;
  condition?: string;
  storage?: string;
  sim?: string;
  finish?: string;
  price?: string;
  campaignRef?: string;
}

function readSessionCampaignRef(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = window.sessionStorage.getItem('ivox_attribution_v1');
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as { utm_campaign?: string; fbclid?: string };
    return parsed.utm_campaign || (parsed.fbclid ? 'meta_ads_click' : undefined);
  } catch {
    return undefined;
  }
}

export function buildWhatsappQuoteMessage(params: WhatsappQuoteParams): string {
  const parts = ['Hola IVOX PHONE 👋,'];
  if (params.model) {
    parts.push(`estoy interesado en el *${params.model}*`);
  } else {
    parts.push('estoy interesado en cotizar un iPhone');
  }

  const isSkip = (val?: string) =>
    !val || val === 'Por confirmar' || val === 'No especificado' || val === 'Todos los colores';
  const isPriceInquiry = !params.price || params.price === 'Consultar precio';

  const details: string[] = [];
  if (!isSkip(params.condition)) details.push(`Condición: ${params.condition}`);
  if (!isSkip(params.storage)) details.push(`Capacidad: ${params.storage}`);
  if (!isSkip(params.sim)) details.push(`SIM: ${params.sim}`);
  if (!isSkip(params.finish)) details.push(`Color: ${params.finish}`);
  if (!isPriceInquiry) details.push(`Precio catálogo: ${params.price}`);

  if (details.length > 0) {
    parts.push(`(${details.join(' · ')})`);
  }

  if (isPriceInquiry) {
    parts.push('¿Me podrías confirmar precio de hoy, capacidades y stock disponible en Galería Center (Stand 117), Jesús María?');
  } else {
    parts.push('¿Tienen stock disponible para recojo en Galería Center (Stand 117), Jesús María?');
  }

  const ref = params.campaignRef || readSessionCampaignRef();
  if (ref) {
    parts.push(`[Campaña: ${ref}]`);
  }
  return parts.join(' ');
}

export function buildWhatsappUrl(params: WhatsappQuoteParams): string {
  const message = buildWhatsappQuoteMessage(params);
  return `https://wa.me/${BRAND_CONFIG.productionFields.whatsappE164}?text=${encodeURIComponent(message)}`;
}
