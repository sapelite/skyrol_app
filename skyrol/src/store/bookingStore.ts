'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Booking, UserProfile, CheckoutFormData, LineItem, PackId } from '@/types';

interface BookingState {
  user: UserProfile | null;
  bookings: Booking[];
  isProfileOpen: boolean;

  createBooking: (
    customer: CheckoutFormData,
    lineItems: LineItem[],
    total: number,
    packId: PackId | null
  ) => Booking;
  setProfileOpen: (open: boolean) => void;
  logout: () => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      user: null,
      bookings: [],
      isProfileOpen: false,

      createBooking: (customer, lineItems, total, packId) => {
        const booking: Booking = {
          id: `SKY-${Date.now().toString(36).toUpperCase()}`,
          createdAt: new Date().toISOString(),
          customer,
          lineItems,
          total,
          packId,
          status: 'pending',
        };

        set((state) => ({
          user: {
            fullName: customer.fullName,
            email: customer.email,
            phone: customer.phone,
          },
          bookings: [booking, ...state.bookings],
        }));

        return booking;
      },

      setProfileOpen: (open) => set({ isProfileOpen: open }),

      logout: () => set({ user: null, bookings: [] }),
    }),
    {
      name: 'skyrol-account',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        bookings: state.bookings,
      }),
    }
  )
);
