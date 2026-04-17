import { Service, LineItem, PackId } from '@/types';
import { essentials } from '@/data/essentials';
import { packs } from '@/data/packs';
import { VISA_OPTIONS, SERVICE_FEE } from './constants';

const allServices = essentials;

type Lang = 'en' | 'fr';

const L = {
  day: { en: 'day', fr: 'jour' },
  days: { en: 'days', fr: 'jours' },
  week: { en: 'week', fr: 'semaine' },
  weeks: { en: 'weeks', fr: 'semaines' },
  month: { en: 'month', fr: 'mois' },
  months: { en: 'months', fr: 'mois' },
  people: { en: 'people', fr: 'personnes' },
  person: { en: 'person', fr: 'personne' },
  groupOf: { en: 'Group of', fr: 'Groupe de' },
  allPricesAdjusted: { en: 'All prices adjusted for group size', fr: 'Tarifs ajustés pour la taille du groupe' },
  flexible: { en: 'Flexible', fr: 'Flexible' },
  customQuote: { en: 'Custom quote', fr: 'Sur devis' },
  from: { en: 'from', fr: 'à partir de' },
  serviceFee: { en: 'Service fee', fr: 'Frais de service' },
  waivedByKit: { en: 'Offered with Kit de Base', fr: 'Offert avec le Kit de Base' },
};

const tr = (key: keyof typeof L, lang: Lang) => L[key][lang];

export function getService(id: string): Service | undefined {
  return allServices.find((s) => s.id === id);
}

export function calculateServicePrice(
  serviceId: string,
  quantity: number,
  visaOption?: string
): number | null {
  const service = getService(serviceId);
  if (!service) return null;

  switch (service.pricingModel) {
    case 'fixed':
      return service.basePrice;
    case 'per-day':
    case 'per-week':
    case 'per-month':
      return service.basePrice! * quantity;
    case 'variable': {
      if (serviceId === 'visa' && visaOption) {
        const option = VISA_OPTIONS.find((o) => o.value === visaOption);
        return option?.price ?? null;
      }
      return service.basePrice;
    }
    case 'flexible':
    case 'custom-quote':
      return null;
    default:
      return null;
  }
}

export function getServiceDetail(
  serviceId: string,
  quantity: number,
  visaOption?: string,
  lang: Lang = 'en',
): string | undefined {
  const service = getService(serviceId);
  if (!service) return undefined;

  switch (service.pricingModel) {
    case 'per-day':
      return `${quantity} ${quantity === 1 ? tr('day', lang) : tr('days', lang)} × ${service.basePrice}€`;
    case 'per-week':
      return `${quantity} ${quantity === 1 ? tr('week', lang) : tr('weeks', lang)} × ${service.basePrice}€`;
    case 'per-month':
      return `${quantity} ${quantity === 1 ? tr('month', lang) : tr('months', lang)} × ${service.basePrice}€`;
    case 'variable': {
      if (serviceId === 'visa' && visaOption) {
        const option = VISA_OPTIONS.find((o) => o.value === visaOption);
        return option?.label;
      }
      if (serviceId === 'airport-pickup' && service.basePrice !== null) {
        return `${tr('from', lang)} ${service.basePrice}€`;
      }
      return undefined;
    }
    case 'flexible':
      return tr('flexible', lang);
    case 'custom-quote':
      return tr('customQuote', lang);
    default:
      return undefined;
  }
}

export function buildLineItems(
  selectedServiceIds: string[],
  durations: Record<string, number>,
  visaOption: string | null,
  selectedPack: PackId | null,
  groupSize: number = 1,
  lang: Lang = 'en',
): LineItem[] {
  const items: LineItem[] = [];
  const pack = selectedPack ? packs.find((p) => p.id === selectedPack) : null;
  const packServiceIds = pack ? new Set(pack.includedServiceIds) : new Set<string>();
  const isKitBase = selectedPack === 'kit-base';

  if (pack) {
    if (pack.isQuote) {
      items.push({
        serviceId: null,
        label: pack.name,
        price: null,
        isPackItem: true,
        detail: tr('customQuote', lang),
        hasDuration: false,
      });
    } else {
      const packTotal = pack.price! * groupSize;
      items.push({
        serviceId: null,
        label: pack.name,
        price: packTotal,
        isPackItem: true,
        detail: groupSize > 1
          ? `${pack.price}€ × ${groupSize} ${tr('people', lang)}`
          : undefined,
        hasDuration: false,
      });
    }
  }

  for (const serviceId of selectedServiceIds) {
    if (packServiceIds.has(serviceId)) continue;

    const service = getService(serviceId);
    if (!service) continue;

    const quantity = durations[serviceId] || 1;
    const basePrice = calculateServicePrice(serviceId, quantity, visaOption || undefined);
    const price = basePrice !== null ? basePrice * groupSize : null;
    const detail = getServiceDetail(serviceId, quantity, visaOption || undefined, lang);
    const hasDuration = ['per-day', 'per-week', 'per-month'].includes(service.pricingModel);

    items.push({
      serviceId,
      label: service.name,
      price,
      detail: groupSize > 1 && basePrice !== null
        ? `${detail ? detail + ' ' : ''}× ${groupSize} ${tr('people', lang)}`
        : detail,
      isPackItem: false,
      note: service.note,
      hasDuration,
      isApprox: serviceId === 'airport-pickup',
    });
  }

  if (groupSize > 1) {
    items.push({
      serviceId: null,
      label: `${tr('groupOf', lang)} ${groupSize} ${tr('people', lang)}`,
      price: null,
      isPackItem: false,
      detail: tr('allPricesAdjusted', lang),
      hasDuration: false,
    });
  }

  const hasAnyPayable = items.some((it) => it.price !== null);
  if (hasAnyPayable && !isKitBase) {
    items.push({
      serviceId: null,
      label: tr('serviceFee', lang),
      price: SERVICE_FEE,
      isPackItem: false,
      hasDuration: false,
    });
  } else if (isKitBase && pack && !pack.isQuote) {
    items.push({
      serviceId: null,
      label: tr('serviceFee', lang),
      price: null,
      detail: tr('waivedByKit', lang),
      isPackItem: false,
      hasDuration: false,
    });
  }

  return items;
}

export function calculateTotal(lineItems: LineItem[]): number {
  return lineItems.reduce((sum, item) => sum + (item.price ?? 0), 0);
}
