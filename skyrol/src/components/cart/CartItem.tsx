'use client';

import { LineItem } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { getService } from '@/lib/pricing';
import { X, Minus, Plus } from 'lucide-react';

interface CartItemProps {
  item: LineItem;
}

export default function CartItem({ item }: CartItemProps) {
  const toggleService = useCartStore((s) => s.toggleService);
  const removePack = useCartStore((s) => s.removePack);
  const setCartExpanded = useCartStore((s) => s.setCartExpanded);
  const durations = useCartStore((s) => s.durations);
  const setDuration = useCartStore((s) => s.setDuration);

  const service = item.serviceId ? getService(item.serviceId) : null;
  const canRemove = item.serviceId || item.isPackItem;
  const duration = item.serviceId ? durations[item.serviceId] : null;
  const min = service?.minQuantity ?? 1;
  const max = service?.maxQuantity ?? 30;

  const handleRemove = () => {
    if (item.isPackItem) {
      removePack();
    } else if (item.serviceId) {
      toggleService(item.serviceId);
    }
  };

  const handleGoToCustomize = () => {
    setCartExpanded(false);
    setTimeout(() => {
      document.getElementById('customize-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  const adjustDuration = (delta: number) => {
    if (!item.serviceId || !duration) return;
    const next = Math.max(min, Math.min(max, (duration ?? min) + delta));
    setDuration(item.serviceId, next);
  };

  return (
    <div className="flex items-center gap-3 py-3.5 border-b border-sand-200/70 last:border-0 group">
      {/* Info — tap to scroll to customize */}
      <button
        onClick={handleGoToCustomize}
        className="flex-1 min-w-0 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-dark-700 truncate hover:text-coral-500 transition-colors">
            {item.label}
          </span>
          {item.isPackItem && (
            <span className="text-[10px] font-bold text-white bg-coral-500 px-1.5 py-0.5 rounded">
              PACK
            </span>
          )}
        </div>
        {item.detail && (
          <span className="text-xs text-dark-300 block mt-0.5">{item.detail}</span>
        )}
        {item.note && (
          <span className="text-[11px] text-dark-300 italic block mt-0.5">
            {item.note}
          </span>
        )}
      </button>

      {/* Quantity adjuster for duration-based items */}
      {item.hasDuration && duration !== null && duration !== undefined && (
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => adjustDuration(-1)}
            disabled={duration <= min}
            className="w-7 h-7 rounded-lg bg-sand-100 flex items-center justify-center hover:bg-sand-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <Minus size={13} className="text-dark-500" />
          </button>
          <span className="text-xs font-bold text-dark-700 w-6 text-center tabular-nums">
            {duration}
          </span>
          <button
            onClick={() => adjustDuration(1)}
            disabled={duration >= max}
            className="w-7 h-7 rounded-lg bg-sand-100 flex items-center justify-center hover:bg-sand-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <Plus size={13} className="text-dark-500" />
          </button>
        </div>
      )}

      {/* Price */}
      <span className="text-sm font-bold text-dark-800 shrink-0 tabular-nums min-w-12 text-right">
        {item.price !== null ? `${item.price}€` : item.detail || '—'}
      </span>

      {/* Remove button */}
      {canRemove && (
        <button
          onClick={handleRemove}
          className="w-7 h-7 rounded-lg flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-50 transition-all shrink-0 cursor-pointer"
        >
          <X size={14} className="text-red-400" />
        </button>
      )}
    </div>
  );
}
