import { RESTAURANT_CONFIG, type RestaurantOption } from '../config/restaurant';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  selectedRestaurant?: RestaurantOption;
}

export function Footer({ selectedRestaurant }: FooterProps) {
  const directUrl = buildDirectWhatsAppUrl(selectedRestaurant);
  const displayPhone = selectedRestaurant?.phoneDisplay || RESTAURANT_CONFIG.phoneDisplay;

  return (
    <footer className="border-t border-[#f6f2e9]/15 bg-[#032625]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <a
              href="#top"
              className="font-display text-3xl font-semibold tracking-tight text-[#f6f2e9]"
            >
              {RESTAURANT_CONFIG.name}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#c2d4d0]">
              {RESTAURANT_CONFIG.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#f6f2e9]">
              WhatsApp Ordering
            </h3>
            <p className="mt-3 text-sm text-[#c2d4d0]">
              {selectedRestaurant
                ? `Ordering from ${selectedRestaurant.name}.`
                : 'Send your order straight to our kitchen.'}
            </p>
            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-[#f6f2e9] underline decoration-[#2e8b67] underline-offset-4 transition-colors hover:text-[#369e76]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{displayPhone}</span>
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#f6f2e9]">
              Opening Hours
            </h3>
            <dl className="mt-3 space-y-2 text-sm text-[#c2d4d0]">
              {RESTAURANT_CONFIG.openingHours.map((entry) => (
                <div
                  key={entry.days}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <dt>{entry.days}</dt>
                  <dd className="font-medium tabular-nums text-[#f6f2e9]">
                    {entry.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#f6f2e9]/12 pt-6 text-xs text-[#c2d4d0] sm:flex-row sm:items-center">
          <p>
            &copy; {RESTAURANT_CONFIG.copyrightYear} {RESTAURANT_CONFIG.name}. All rights reserved.
          </p>
          <a
            href="#menu"
            className="transition-colors hover:text-[#f6f2e9] hover:underline underline-offset-4"
          >
            Back to Menu
          </a>
        </div>
      </div>
    </footer>
  );
}
