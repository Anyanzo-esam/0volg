import { useState } from 'react';
import { Check, Minus, Plus, UtensilsCrossed } from 'lucide-react';
import type { MenuItem } from '../config/restaurant';
import { formatCurrency } from '../utils/whatsapp';

interface MenuCardProps {
  item: MenuItem;
  inOrderQty: number;
  onAddToOrder: (item: MenuItem, quantity: number) => void;
  onOpenOrder: () => void;
}

export function MenuCard({
  item,
  inOrderQty,
  onAddToOrder,
  onOpenOrder,
}: MenuCardProps) {
  const [selectedQty, setSelectedQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleDecrease = () => {
    setSelectedQty((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setSelectedQty((prev) => Math.min(25, prev + 1));
  };

  const handleAdd = () => {
    onAddToOrder(item, selectedQty);
    setJustAdded(true);
    setSelectedQty(1);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      className="group relative flex h-full flex-col"
      aria-labelledby={`menu-item-${item.id}`}
    >

      {/* Emerald numbered indicator */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <span
          aria-label={`Item number ${item.number}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2e8b67] text-sm font-semibold tabular-nums text-[#f6f2e9]"
        >
          {item.number}
        </span>

        {inOrderQty > 0 && (
          <button
            type="button"
            onClick={onOpenOrder}
            className="text-xs font-medium tracking-wide text-[#c2d4d0] underline decoration-[#2e8b67] underline-offset-4 transition-colors hover:text-[#f6f2e9] tabular-nums whitespace-nowrap shrink-0"
          >
            In order: {inOrderQty}
          </button>
        )}
      </div>

      {/* Dish title + bold price aligned on one row */}
      <div className="flex items-baseline justify-between gap-4">
        <h3
          id={`menu-item-${item.id}`}
          className="text-xl font-semibold leading-snug tracking-tight text-[#f6f2e9] sm:text-2xl"
        >
          {item.name}
        </h3>
        <span className="text-xl font-bold tabular-nums text-[#f6f2e9] shrink-0 sm:text-2xl">
          {formatCurrency(item.price)}
        </span>
      </div>

      {/* Description */}
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#c2d4d0] sm:text-[15px]">
        {item.description}
      </p>

      {/* Food photography */}
      <div className="relative mt-5 overflow-hidden rounded-lg bg-[#032625]">
        {imageError ? (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-[#07403e] px-6 text-center text-[#c2d4d0]">
            <UtensilsCrossed className="h-9 w-9 opacity-60" aria-hidden="true" />
            <span className="font-display text-lg text-[#f6f2e9]">
              {item.name}
            </span>
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
          />
        )}

        {item.highlight && (
          <div className="flex justify-center bg-[#032625]/92 py-1.5 text-center">
            <span className="text-xs font-semibold tracking-wider text-[#d9b45a]">
              {item.highlight}
            </span>
          </div>
        )}
      </div>

      {/* Quantity selector + Add to Order controls aligned at bottom */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <div
          className="inline-flex items-center rounded-md border border-[#f6f2e9]/25 bg-[#032625]/60"
          role="group"
          aria-label={`Quantity for ${item.name}`}
        >
          <button
            type="button"
            onClick={handleDecrease}
            aria-label={`Decrease quantity for ${item.name}`}
            className="inline-flex h-11 w-11 items-center justify-center text-[#f6f2e9] transition-colors hover:bg-[#07403e] rounded-l-md"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            aria-live="polite"
            className="min-w-[2.25rem] text-center text-sm font-semibold tabular-nums text-[#f6f2e9]"
          >
            {selectedQty}
          </span>
          <button
            type="button"
            onClick={handleIncrease}
            aria-label={`Increase quantity for ${item.name}`}
            className="inline-flex h-11 w-11 items-center justify-center text-[#f6f2e9] transition-colors hover:bg-[#07403e] rounded-r-md"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 sm:flex-initial ${
            justAdded
              ? 'bg-[#369e76] text-[#f6f2e9]'
              : 'bg-[#f6f2e9] text-[#043433] hover:bg-[#e5dfd2]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <span>Add to Order</span>
          )}
        </button>
      </div>
    </article>
  );
}
