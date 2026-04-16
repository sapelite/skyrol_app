'use client';

import { useMemo } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PackId } from '@/types';
import { packs } from '@/data/packs';
import { essentials } from '@/data/essentials';
import { activities } from '@/data/activities';
import { buildLineItems, calculateTotal } from '@/lib/pricing';

const allServices = [...essentials, ...activities];
const DURATION_MODELS = new Set(['per-day', 'per-week', 'per-month']);

interface CartState {
  selectedServices: string[];
  durations: Record<string, number>;
  visaOption: string | null;
  selectedPack: PackId | null;
  groupSize: number;

  isCartExpanded: boolean;
  isCheckoutOpen: boolean;
  hasSeenPackSuggestion: boolean;

  toggleService: (serviceId: string) => void;
  setDuration: (serviceId: string, value: number) => void;
  setVisaOption: (option: string) => void;
  selectPack: (packId: PackId) => void;
  removePack: () => void;
  setGroupSize: (size: number) => void;
  clearCart: () => void;
  setCartExpanded: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  dismissPackSuggestion: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      selectedServices: [],
      durations: {},
      visaOption: null,
      selectedPack: null,
      groupSize: 1,
      isCartExpanded: false,
      isCheckoutOpen: false,
      hasSeenPackSuggestion: false,

      toggleService: (serviceId) =>
        set((state) => {
          const has = state.selectedServices.includes(serviceId);
          let nextPack = state.selectedPack;
          let nextDurations = state.durations;

          let next: string[];
          if (has) {
            next = state.selectedServices.filter((id) => id !== serviceId);
            if (nextPack) {
              const pack = packs.find((p) => p.id === nextPack);
              if (pack?.includedServiceIds.includes(serviceId)) {
                nextPack = null;
              }
            }
          } else {
            next = [...state.selectedServices, serviceId];
            // Initialize duration for duration-based services
            const service = allServices.find((s) => s.id === serviceId);
            if (service && DURATION_MODELS.has(service.pricingModel) && !(serviceId in state.durations)) {
              nextDurations = { ...state.durations, [serviceId]: service.minQuantity ?? 1 };
            }
          }

          return { selectedServices: next, selectedPack: nextPack, durations: nextDurations };
        }),

      setDuration: (serviceId, value) =>
        set((state) => ({
          durations: { ...state.durations, [serviceId]: value },
        })),

      setVisaOption: (option) => set({ visaOption: option }),

      selectPack: (packId) =>
        set((state) => {
          const pack = packs.find((p) => p.id === packId);
          if (!pack) return {};

          const next = [...state.selectedServices];
          const nextDurations = { ...state.durations };
          for (const sid of pack.includedServiceIds) {
            if (!next.includes(sid)) next.push(sid);
            // Initialize duration for newly added duration-based services
            const service = allServices.find((s) => s.id === sid);
            if (service && DURATION_MODELS.has(service.pricingModel) && !(sid in nextDurations)) {
              nextDurations[sid] = service.minQuantity ?? 1;
            }
          }

          return { selectedPack: packId, selectedServices: next, durations: nextDurations };
        }),

      removePack: () => set({ selectedPack: null }),

      setGroupSize: (size) => set({ groupSize: size }),

      clearCart: () =>
        set({
          selectedServices: [],
          durations: {},
          visaOption: null,
          selectedPack: null,
          groupSize: 1,
        }),

      setCartExpanded: (open) => set({ isCartExpanded: open }),
      setCheckoutOpen: (open) => set({ isCheckoutOpen: open }),
      dismissPackSuggestion: () => set({ hasSeenPackSuggestion: true }),
    }),
    {
      name: 'skyrol-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        selectedServices: state.selectedServices,
        durations: state.durations,
        visaOption: state.visaOption,
        selectedPack: state.selectedPack,
        groupSize: state.groupSize,
      }),
    }
  )
);

// Helper to convert array to Set for components that need it
function useSelectedSet() {
  const selectedServices = useCartStore((s) => s.selectedServices);
  return useMemo(() => new Set(selectedServices), [selectedServices]);
}

export function useLineItems() {
  const selectedServices = useSelectedSet();
  const durations = useCartStore((s) => s.durations);
  const visaOption = useCartStore((s) => s.visaOption);
  const selectedPack = useCartStore((s) => s.selectedPack);
  const groupSize = useCartStore((s) => s.groupSize);

  return useMemo(
    () => buildLineItems(selectedServices, durations, visaOption, selectedPack, groupSize),
    [selectedServices, durations, visaOption, selectedPack, groupSize]
  );
}

export function useCartTotal() {
  const lineItems = useLineItems();
  return useMemo(() => calculateTotal(lineItems), [lineItems]);
}

export const useSelectedCount = () =>
  useCartStore((state) => state.selectedServices.length);

export { useSelectedSet };
