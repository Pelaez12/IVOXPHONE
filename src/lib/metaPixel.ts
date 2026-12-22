import type { IphoneModel } from '../data/catalog';

export const META_PIXEL_ID = '2239849850291774';
export const ATTRIBUTION_STORAGE_KEY = 'ivox_attribution_v1';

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

export interface AttributionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  fbclid?: string;
}

export interface QuoteLeadPayload {
  modelId: string;
  modelName: string;
  variantLabel?: string;
  price?: string;
  source: string;
}

export interface CheckoutPayload {
  modelName?: string;
  price?: string;
  source: string;
}

const ATTRIBUTION_KEYS: (keyof AttributionContext)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'fbclid',
];

function readStoredAttribution(): AttributionContext {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AttributionContext) : {};
  } catch {
    return {};
  }
}

export function getAttributionContext(): AttributionContext {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  const incoming: AttributionContext = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      incoming[key] = value.slice(0, 120);
    }
  }

  const existing = readStoredAttribution();
  const merged = Object.keys(incoming).length > 0 ? { ...existing, ...incoming } : existing;

  if (Object.keys(incoming).length > 0) {
    try {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  }
  return merged;
}

export function getCampaignLabel(): string | undefined {
  const ctx = getAttributionContext();
  return ctx.utm_campaign || ctx.utm_content || (ctx.fbclid ? 'meta_ads_click' : undefined);
}

function trackEvent(
  command: 'track' | 'trackCustom',
  eventName: string,
  parameters: Record<string, unknown>
): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  window.fbq(command, eventName, {
    ...getAttributionContext(),
    ...parameters,
  });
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
  trackEvent('track', 'ViewContent', {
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

  trackEvent('track', 'Lead', {
    content_ids: [payload.modelId],
    content_name: contentName,
    content_category: payload.source,
    currency: 'PEN',
    ...(value !== undefined ? { value } : {}),
  });
}

export function trackWhatsappContact(source: string, contentName?: string): void {
  trackEvent('track', 'Contact', {
    content_name: contentName || 'WhatsApp IVOX PHONE',
    content_category: source,
  });
}

export function trackFindLocation(source: string): void {
  trackEvent('track', 'FindLocation', {
    content_name: 'Galería Center Stand 117, Jesús María',
    content_category: source,
  });
}

export function trackFilterChange(filterType: 'series' | 'condition', value: string): void {
  trackEvent('track', 'Search', {
    search_string: `${filterType}:${value}`,
    content_category: 'catalog_filter',
  });
}

export function trackInitiateCheckout(payload: CheckoutPayload): void {
  const value = parsePenPrice(payload.price);
  trackEvent('track', 'InitiateCheckout', {
    content_name: payload.modelName || 'Cotización IVOX',
    content_category: payload.source,
    currency: 'PEN',
    ...(value !== undefined ? { value } : {}),
  });
}

export function trackCampaignInterest(campaignId: string, campaignTitle: string): void {
  trackEvent('track', 'Lead', {
    content_ids: [campaignId],
    content_name: campaignTitle,
    content_category: 'campaign_roadmap',
  });
}

export function trackHighIntentEngagement(): void {
  trackEvent('trackCustom', 'HighIntentEngaged', {
    seconds_on_page: 30,
  });
}
