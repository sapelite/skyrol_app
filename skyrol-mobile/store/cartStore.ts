import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PackId } from '@/types';
import { buildLineItems, calculateTotal, getService } from '@/lib/pricing';
import { packs as allPacks } from '@/data/packs';
import { useProfileStore } from '@/store/profileStore';
import { GUIDE_UNLOCK_THRESHOLD } from '@/lib/constants';

interface CartState {
  selectedServices: string[];
  durations: Record<string, number>;
  visaOption: string | null;
  selectedPack: PackId | null;
  groupSize: number;
  packSuggestionShown: boolean;

  toggleService: (id: string) => void;
  setDuration: (id: string, value: number) => void;
  setVisaOption: (option: string) => void;
  selectPack: (id: PackId | null) => void;
  setGroupSize: (size: number) => void;
  markPackSuggestionShown: () => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      selectedServices: [],
      durations: {},
      visaOption: null,
      selectedPack: null,
      groupSize: 1,
      packSuggestionShown: false,

      toggleService: (id) =>
        set((state) => {
          const isSelected = state.selectedServices.includes(id);
          if (isSelected) {
            return {
              selectedServices: state.selectedServices.filter((s) => s !== id),
            };
          }
          const service = getService(id);
          const newDurations = { ...state.durations };
          if (service && ['per-day', 'per-week', 'per-month'].includes(service.pricingModel)) {
            newDurations[id] = newDurations[id] || service.minQuantity || 1;
          }
          return {
            selectedServices: [...state.selectedServices, id],
            durations: newDurations,
          };
        }),

      setDuration: (id, value) =>
        set((state) => ({
          durations: { ...state.durations, [id]: value },
        })),

      setVisaOption: (option) => set({ visaOption: option }),

      selectPack: (id) =>
        set((state) => {
          if (!id) return { selectedPack: null };
          const newDurations = { ...state.durations };
          const pack = allPacks.find((p) => p.id === id);
          if (pack) {
            for (const sid of pack.includedServiceIds) {
              const service = getService(sid);
              if (service && ['per-day', 'per-week', 'per-month'].includes(service.pricingModel)) {
                newDurations[sid] = newDurations[sid] || service.minQuantity || 1;
              }
            }
          }
          return { selectedPack: id, durations: newDurations };
        }),

      setGroupSize: (size) => set({ groupSize: size }),
      markPackSuggestionShown: () => set({ packSuggestionShown: true }),
      clearCart: () =>
        set({
          selectedServices: [],
          durations: {},
          visaOption: null,
          selectedPack: null,
          groupSize: 1,
          packSuggestionShown: false,
        }),
    }),
    {
      name: 'skyrol-cart',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        selectedServices: state.selectedServices,
        durations: state.durations,
        visaOption: state.visaOption,
        selectedPack: state.selectedPack,
        groupSize: state.groupSize,
      }),
    },
  ),
);

export function useLineItems() {
  const { selectedServices, durations, visaOption, selectedPack, groupSize } = useCartStore();
  const lang = useProfileStore((s) => s.language);
  const items = buildLineItems(selectedServices, durations, visaOption, selectedPack, groupSize, lang);
  const total = calculateTotal(items);
  return { items, total };
}

export function useCartCount() {
  const { selectedServices, selectedPack } = useCartStore();
  return selectedServices.length + (selectedPack ? 1 : 0);
}

export function useShouldShowPackSuggestion() {
  const { selectedServices, selectedPack, packSuggestionShown } = useCartStore();
  return selectedServices.length >= 3 && !selectedPack && !packSuggestionShown;
}

export function useGuideUnlocked() {
  const selectedServices = useCartStore((s) => s.selectedServices);
  const selectedPack = useCartStore((s) => s.selectedPack);
  if (selectedPack) return true;
  const nonGuide = selectedServices.filter((id) => id !== 'guide').length;
  return nonGuide >= GUIDE_UNLOCK_THRESHOLD;
}

export function useGuideIncludedInPack() {
  const selectedPack = useCartStore((s) => s.selectedPack);
  return !!selectedPack;
}
