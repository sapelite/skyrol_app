import { LineItem, CheckoutFormData } from '@/types';
import { WHATSAPP_NUMBER } from './constants';

export function buildWhatsAppMessage(
  formData: CheckoutFormData,
  lineItems: LineItem[],
  total: number
): string {
  const lines: string[] = [
    '🌴 *New Skyrol Booking Request*',
    '',
    `👤 Name: ${formData.fullName}`,
    `📧 Email: ${formData.email}`,
    `📱 Phone: ${formData.phone}`,
    `📅 Travel: ${formData.arrivalDate} → ${formData.departureDate}`,
    '',
    '🛒 *Selected Services:*',
  ];

  for (const item of lineItems) {
    const priceStr = item.price !== null ? `${item.price}€` : item.detail || 'TBD';
    const detailStr = item.detail && item.price !== null ? ` (${item.detail})` : '';
    lines.push(`  • ${item.label}${detailStr} — ${priceStr}`);
  }

  lines.push('');
  lines.push(`💰 *Total: ${total}€*`);

  // Note about flexible/custom items
  const customItems = lineItems.filter((i) => i.price === null);
  if (customItems.length > 0) {
    lines.push('');
    lines.push('📝 _Some items require a custom quote and are not included in the total._');
  }

  return lines.join('\n');
}

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
