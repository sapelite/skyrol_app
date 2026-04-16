import { Service, LineItem, PackId } from '@/types';
import { essentials } from '@/data/essentials';
import { activities } from '@/data/activities';
import { packs } from '@/data/packs';
import { VISA_OPTIONS } from './constants';

const allServices = [...essentials, ...activities];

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
  visaOption?: string
): string | undefined {
  const service = getService(serviceId);
  if (!service) return undefined;

  switch (service.pricingModel) {
    case 'per-day':
      return `${quantity} ${quantity === 1 ? 'day' : 'days'} × ${service.basePrice}€`;
    case 'per-week':
      return `${quantity} ${quantity === 1 ? 'week' : 'weeks'} × ${service.basePrice}€`;
    case 'per-month':
      return `${quantity} ${quantity === 1 ? 'month' : 'months'} × ${service.basePrice}€`;
    case 'variable': {
      if (serviceId === 'visa' && visaOption) {
        const option = VISA_OPTIONS.find((o) => o.value === visaOption);
        return option?.label;
      }
      return undefined;
    }
    case 'flexible':
      return 'Flexible';
    case 'custom-quote':
      return 'Custom quote';
    default:
      return undefined;
  }
}

export function buildLineItems(
  selectedServiceIds: Set<string>,
  durations: Record<string, number>,
  visaOption: string | null,
  selectedPack: PackId | null,
  groupSize: number = 1
): LineItem[] {
  const items: LineItem[] = [];
  const pack = selectedPack ? packs.find((p) => p.id === selectedPack) : null;
  const packServiceIds = pack ? new Set(pack.includedServiceIds) : new Set<string>();

  if (pack) {
    if (pack.isQuote) {
      // Quote-based packs — no price, just a label
      items.push({
        serviceId: null,
        label: pack.name,
        price: null,
        isPackItem: true,
        detail: 'Custom quote',
        hasDuration: false,
      });
    } else {
      // Priced packs — base + extras from customization
      let extraCost = 0;

      for (const sid of pack.includedServiceIds) {
        const service = getService(sid);
        if (!service) continue;

        if (['per-day', 'per-week', 'per-month'].includes(service.pricingModel)) {
          const quantity = durations[sid] || 1;
          const min = service.minQuantity ?? 1;
          const extra = quantity - min;
          if (extra > 0 && service.basePrice) {
            extraCost += extra * service.basePrice;
          }
        }

        if (service.pricingModel === 'variable' && sid === 'visa' && visaOption) {
          const option = VISA_OPTIONS.find((o) => o.value === visaOption);
          const selectedPrice = option?.price ?? 0;
          const basePrice = service.basePrice ?? 0;
          const extra = (selectedPrice ?? 0) - basePrice;
          if (extra > 0) {
            extraCost += extra;
          }
        }
      }

      const packTotal = (pack.price! + extraCost) * groupSize;
      items.push({
        serviceId: null,
        label: pack.name,
        price: packTotal,
        isPackItem: true,
        detail: groupSize > 1
          ? `${pack.price}€ × ${groupSize} people${extraCost > 0 ? ` + ${extraCost * groupSize}€ extras` : ''}`
          : extraCost > 0 ? `${pack.price}€ base + ${extraCost}€ extras` : undefined,
        hasDuration: false,
      });
    }
  }

  // Non-pack services — multiply by group size
  for (const serviceId of selectedServiceIds) {
    if (packServiceIds.has(serviceId)) continue;

    const service = getService(serviceId);
    if (!service) continue;

    const quantity = durations[serviceId] || 1;
    const basePrice = calculateServicePrice(serviceId, quantity, visaOption || undefined);
    const price = basePrice !== null ? basePrice * groupSize : null;
    const detail = getServiceDetail(serviceId, quantity, visaOption || undefined);
    const hasDuration = ['per-day', 'per-week', 'per-month'].includes(service.pricingModel);

    items.push({
      serviceId,
      label: service.name,
      price,
      detail: groupSize > 1 && basePrice !== null
        ? `${detail ? detail + ' ' : ''}× ${groupSize} people`
        : detail,
      isPackItem: false,
      note: service.note,
      hasDuration,
    });
  }

  // Group size line (informational, no extra cost — already factored in)
  if (groupSize > 1) {
    items.push({
      serviceId: null,
      label: `Group of ${groupSize} people`,
      price: null,
      isPackItem: false,
      detail: 'All prices adjusted for group size',
      hasDuration: false,
    });
  }

  return items;
}

export function calculateTotal(lineItems: LineItem[]): number {
  return lineItems.reduce((sum, item) => sum + (item.price ?? 0), 0);
}
