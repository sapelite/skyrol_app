'use client';

import { useEffect, useRef, useState } from 'react';
import { useCartStore, useSelectedCount } from '@/store/cartStore';

export function usePackSuggestion() {
  const count = useSelectedCount();
  const hasSeenPackSuggestion = useCartStore((s) => s.hasSeenPackSuggestion);
  const selectedPack = useCartStore((s) => s.selectedPack);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (count >= 3 && !hasSeenPackSuggestion && !selectedPack) {
      timeoutRef.current = setTimeout(() => {
        setShowPopup(true);
      }, 500);
    } else {
      setShowPopup(false);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [count, hasSeenPackSuggestion, selectedPack]);

  return showPopup;
}
