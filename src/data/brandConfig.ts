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
    landmarks: string[];
  };
  social: {
    tiktokHandle: string;
    tiktokUrl: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  /**
   * Campos marcados en el Brand Kit oficial como pendientes de confirmar antes del deploy final.
   * Reemplaza únicamente estos valores para activar el enlace directo a WhatsApp y horario real.
   */
  productionFields: {
    whatsappDisplay: string;
    whatsappE164: string; // Ejemplo real: '51999999999'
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
    fullAddress: 'Galería Center, Jr. Mariscal Luzuriaga 355, Jesús María, Lima 15072',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Galer%C3%ADa+Center+Jr.+Mariscal+Luzuriaga+355+Jes%C3%BAs+Mar%C3%ADa+Lima',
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
    whatsappDisplay: '+51 9XX XXX XXX',
    whatsappE164: '',
    isWhatsappPlaceholder: true,
    hours: 'Lunes a Sábado · Confirmar horario en tienda',
    standNumber: 'Galería Center · Stand por confirmar',
  },
};

export function buildWhatsappQuoteMessage(params: {
  model?: string;
  condition?: string;
  storage?: string;
  finish?: string;
}): string {
  const parts = ['Hola IVOX PHONE 👋, quiero cotizar stock y precio hoy'];
  if (params.model) parts.push(`del *${params.model}*`);
  const details: string[] = [];
  if (params.condition) details.push(`Condición: ${params.condition}`);
  if (params.storage) details.push(`Capacidad: ${params.storage}`);
  if (params.finish) details.push(`Color: ${params.finish}`);
  if (details.length > 0) {
    parts.push(`(${details.join(' · ')})`);
  }
  parts.push('para recojo en Galería Center, Jesús María. ¿Tienen entrega inmediata y accesorios de regalo?');
  return parts.join(' ');
}
