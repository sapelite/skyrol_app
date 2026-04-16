export type ServiceCategory = 'essential' | 'activity';

export type PricingModel =
  | 'fixed'
  | 'per-day'
  | 'per-week'
  | 'per-month'
  | 'variable'
  | 'flexible'
  | 'custom-quote';

export type PackId = 'influencer' | 'family' | 'expat';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  pricingModel: PricingModel;
  basePrice: number | null;
  unit?: string;
  maxQuantity?: number;
  minQuantity?: number;
  badge?: string;
  note?: string;
  icon: string;
  tag?: 'hot' | 'popular' | 'must-have' | 'best-value' | 'new';
  features?: string[];
}

export interface ServiceSelection {
  serviceId: string;
  quantity: number;
  variant?: string;
}

export interface Pack {
  id: PackId;
  name: string;
  price: number | null;
  individualPrice?: number;
  isQuote?: boolean;
  color: string;
  includedServiceIds: string[];
  description: string;
  features: string[];
}

export interface LineItem {
  serviceId: string | null;
  label: string;
  price: number | null;
  detail?: string;
  isPackItem: boolean;
  note?: string;
  hasDuration: boolean;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  arrivalDate: string;
  departureDate: string;
}

export interface Booking {
  id: string;
  createdAt: string;
  customer: CheckoutFormData;
  lineItems: LineItem[];
  total: number;
  packId: PackId | null;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
}
