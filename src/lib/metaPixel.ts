import type { IphoneModel } from '../data/catalog';

export const META_PIXEL_ID = '2239849850291774';

type MetaPixelFn = (
  command: 'init' | 'track' | 'trackCustom',
  eventName: string,
  parameters?: Record<string, unknown>
) => void;

declare global {
  interface Window {
    fbq?: MetaPixelFn;
  }
}

export interface QuoteLeadPayload {
  modelId: string;
  modelName: string;
  variantLabel?: string;
  price?: string;
  source: string;
}

function trackStandardEvent(
  eventName: string,
  parameters: Record<string, unknown>
): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  window.fbq('track', eventName, parameters);
}

export function parsePenPrice(price?: string): number | undefined {
  if (!price) return undefined;
  const cleaned = price.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
  if (!cleaned) return undefined;
  const parsed = Number.parseFloat(cleaned[1]);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

export function trackViewModel(model: IphoneModel): void {
  const value = parsePenPrice(model.variants[0]?.price ?? model.priceLabel);
  trackStandardEvent('ViewContent', {
    content_ids: [model.id],
    content_name: model.name,
    content_category: model.series,
    content_type: 'product',
    currency: 'PEN',
    ...(value !== undefined ? { value } : {}),
  });
}

export function trackQuoteLead(payload: QuoteLeadPayload): void {
  const value = parsePenPrice(payload.price);
  const contentName = payload.variantLabel
    ? `${payload.modelName} (${payload.variantLabel})`
    : payload.modelName;

  trackStandardEvent('Lead', {
    content_ids: [payload.modelId],
    content_name: contentName,
    content_category: payload.source,
    currency: 'PEN',
    ...(value !== undefined ? { value } : {}),
  });
}

export function trackWhatsappContact(source: string, contentName?: string): void {
  trackStandardEvent('Contact', {
    content_name: contentName || 'WhatsApp IVOX PHONE',
    content_category: source,
  });
}

export function trackFindLocation(source: string): void {
  trackStandardEvent('FindLocation', {
    content_name: 'Galería Center Stand 117, Jesús María',
    content_category: source,
  });
}
