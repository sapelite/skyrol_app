'use client';

import { useCallback, useRef, useState, useEffect } from 'react';

interface PullToRefreshOptions {
  threshold?: number;
  onRefresh?: () => void;
}

export function usePullToRefresh({ threshold = 120, onRefresh }: PullToRefreshOptions = {}) {
  const [pulling, setPulling] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const startY = useRef(0);
  const currentY = useRef(0);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    // Only activate when scrolled to top
    if (window.scrollY > 0) return;
    startY.current = e.touches[0].clientY;
    currentY.current = startY.current;
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (startY.current === 0 || refreshing) return;
      currentY.current = e.touches[0].clientY;
      const distance = currentY.current - startY.current;

      if (distance > 0 && window.scrollY === 0) {
        // Apply rubber-band effect (diminishing returns)
        const dampened = Math.min(distance * 0.4, 180);
        setPullDistance(dampened);
        setPulling(true);

        if (distance > 10) {
          e.preventDefault();
        }
      }
    },
    [refreshing]
  );

  const handleTouchEnd = useCallback(() => {
    if (pullDistance >= threshold * 0.4) {
      setRefreshing(true);
      setPullDistance(50);

      if (onRefresh) {
        onRefresh();
      }

      // Simulate refresh
      setTimeout(() => {
        window.location.reload();
      }, 400);
    } else {
      setPullDistance(0);
      setPulling(false);
    }

    startY.current = 0;
    currentY.current = 0;
  }, [pullDistance, threshold, onRefresh]);

  useEffect(() => {
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

  return { pulling, pullDistance, refreshing };
}
