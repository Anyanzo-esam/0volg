import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  itemCount: number;
  onOpenOrder: () => void;
}

export function Header({ itemCount, onOpenOrder }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#f6f2e9]/15 bg-[#032625]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-center px-5 sm:px-8">
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#2e8b67] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#f6f2e9] transition-colors hover:bg-[#369e76] sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
            aria-label={
              itemCount > 0
                ? `Open your order with ${itemCount} items`
                : 'Open WhatsApp order summary'
            }
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Order via WhatsApp</span>
            <span className="sm:hidden">Order</span>
            {itemCount > 0 && (
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-sm bg-[#032625]/55 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-[#f6f2e9]">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
