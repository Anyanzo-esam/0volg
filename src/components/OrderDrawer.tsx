import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { RestaurantOption } from '../config/restaurant';
import type { OrderLine } from '../utils/whatsapp';
import { OrderSummary } from './OrderSummary';

interface OrderDrawerProps {
  isOpen: boolean;
  lines: OrderLine[];
  selectedRestaurant: RestaurantOption;
  onSelectRestaurant: (restaurantId: string) => void;
  onClose: () => void;
  onUpdateQty: (itemId: string, nextQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearOrder: () => void;
}

export function OrderDrawer({
  isOpen,
  lines,
  selectedRestaurant,
  onSelectRestaurant,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearOrder,
}: OrderDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#021918]/75 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#043433] border-l border-[#f6f2e9]/15 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#f6f2e9]/15 px-6 py-5">
          <div>
            <h2
              id="order-drawer-title"
              className="font-display text-2xl font-medium text-[#f6f2e9]"
            >
              Your Order
            </h2>
            <p className="mt-0.5 text-xs text-[#c2d4d0]">
              Review meals before sending via WhatsApp
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#c2d4d0] transition-colors hover:bg-[#07403e] hover:text-[#f6f2e9]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <OrderSummary
            lines={lines}
            selectedRestaurant={selectedRestaurant}
            onSelectRestaurant={onSelectRestaurant}
            selectorId="drawer-restaurant-select"
            onUpdateQty={onUpdateQty}
            onRemoveItem={onRemoveItem}
            onClearOrder={onClearOrder}
          />
        </div>
      </div>
    </div>
  );
}
