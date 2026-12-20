import { useState } from 'react';
import { Check, Copy, Minus, Plus, Trash2 } from 'lucide-react';
import { RESTAURANT_CONFIG, type RestaurantOption } from '../config/restaurant';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateOrderTotal,
  formatCurrency,
  type OrderLine,
} from '../utils/whatsapp';
import { RestaurantSelector } from './RestaurantSelector';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OrderSummaryProps {
  lines: OrderLine[];
  selectedRestaurant: RestaurantOption;
  onSelectRestaurant: (restaurantId: string) => void;
  selectorId: string;
  onUpdateQty: (itemId: string, nextQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearOrder: () => void;
  compact?: boolean;
}

export function OrderSummary({
  lines,
  selectedRestaurant,
  onSelectRestaurant,
  selectorId,
  onUpdateQty,
  onRemoveItem,
  onClearOrder,
  compact = false,
}: OrderSummaryProps) {
  const [emptyError, setEmptyError] = useState(false);
  const [copied, setCopied] = useState(false);

  const total = calculateOrderTotal(lines);
  const hasItems = lines.length > 0;
  const message = hasItems ? buildWhatsAppOrderMessage(lines, selectedRestaurant) : '';
  const whatsappUrl = hasItems ? buildWhatsAppUrl(message, selectedRestaurant) : '#';
  const displayPhone = selectedRestaurant.phoneDisplay || RESTAURANT_CONFIG.phoneDisplay;

  const handleCopyMessage = async () => {
    if (!hasItems) {
      setEmptyError(true);
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <RestaurantSelector
        id={selectorId}
        selectedId={selectedRestaurant.id}
        onChange={onSelectRestaurant}
      />

      {hasItems ? (
        <>
          <ul className="divide-y divide-[#f6f2e9]/15 border-t border-b border-[#f6f2e9]/15">
            {lines.map(({ item, quantity, subtotal }) => (
              <li
                key={item.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2e8b67] text-xs font-semibold tabular-nums text-[#f6f2e9]">
                    {item.number}
                  </span>
                  <div>
                    <p className="font-semibold text-[#f6f2e9]">{item.name}</p>
                    <p className="text-xs text-[#c2d4d0] tabular-nums">
                      {formatCurrency(item.price)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div
                    className="inline-flex items-center rounded-md border border-[#f6f2e9]/20 bg-[#032625]"
                    role="group"
                    aria-label={`Adjust quantity for ${item.name}`}
                  >
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, quantity - 1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="inline-flex h-10 w-10 items-center justify-center text-[#f6f2e9] transition-colors hover:bg-[#07403e] rounded-l-md"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums text-[#f6f2e9]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, quantity + 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="inline-flex h-10 w-10 items-center justify-center text-[#f6f2e9] transition-colors hover:bg-[#07403e] rounded-r-md"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="min-w-[4.5rem] text-right text-sm font-bold tabular-nums text-[#f6f2e9]">
                    {formatCurrency(subtotal)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name} from order`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#c2d4d0] transition-colors hover:bg-[#07403e] hover:text-[#f6f2e9]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm font-medium tracking-wide text-[#c2d4d0]">
              Total
            </span>
            <span className="text-2xl font-bold tabular-nums text-[#f6f2e9] sm:text-3xl">
              {formatCurrency(total)}
            </span>
          </div>

          {!compact && (
            <div className="rounded-md border border-[#f6f2e9]/15 bg-[#032625]/70 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-medium tracking-wide text-[#c2d4d0]">
                  WhatsApp Message Preview
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c2d4d0] transition-colors hover:text-[#f6f2e9] whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#369e76]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy text</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#f6f2e9]/90 tabular-nums">
                {message}
              </pre>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-[#2e8b67] px-6 py-3 text-sm font-semibold tracking-wide text-[#f6f2e9] transition-colors hover:bg-[#369e76]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Order via WhatsApp</span>
            </a>

            <div className="flex items-center justify-between gap-4 text-xs text-[#c2d4d0]">
              <span>
                Opens WhatsApp ({displayPhone}) for {selectedRestaurant.name}.
              </span>
              <button
                type="button"
                onClick={onClearOrder}
                className="underline underline-offset-4 transition-colors hover:text-[#f6f2e9] whitespace-nowrap shrink-0"
              >
                Clear order
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-5 py-2">
          <div className="border-t border-b border-[#f6f2e9]/15 py-8 text-center">
            <p className="text-base font-medium text-[#f6f2e9]">
              Your order is currently empty.
            </p>
            <p className="mt-1.5 text-sm text-[#c2d4d0]">
              Select at least one meal from the menu to build your WhatsApp order.
            </p>
          </div>

          {emptyError && (
            <p
              role="alert"
              className="rounded-md border border-[#d9b45a]/50 bg-[#d9b45a]/10 px-4 py-3 text-sm text-[#f6f2e9]"
            >
              Please add at least one meal from the menu before clicking Order via WhatsApp.
            </p>
          )}

          <button
            type="button"
            onClick={() => setEmptyError(true)}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-[#2e8b67]/65 px-6 py-3 text-sm font-semibold tracking-wide text-[#f6f2e9] transition-colors hover:bg-[#2e8b67]"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Order via WhatsApp</span>
          </button>
        </div>
      )}
    </div>
  );
}
