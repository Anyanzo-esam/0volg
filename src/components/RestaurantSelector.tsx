import { ChevronDown, MapPin } from 'lucide-react';
import { RESTAURANTS, type RestaurantOption } from '../config/restaurant';

interface RestaurantSelectorProps {
  id: string;
  selectedId: string;
  onChange: (restaurantId: string) => void;
  label?: string;
  centered?: boolean;
}

export function RestaurantSelector({
  id,
  selectedId,
  onChange,
  label = 'Order from restaurant',
  centered = false,
}: RestaurantSelectorProps) {
  const active: RestaurantOption | undefined = RESTAURANTS.find(
    (restaurant) => restaurant.id === selectedId
  );

  return (
    <div className={`w-full ${centered ? 'max-w-xs text-left' : ''}`}>
      <label
        htmlFor={id}
        className={`mb-2 block text-xs font-medium tracking-wide text-[#c2d4d0] ${
          centered ? 'text-center' : ''
        }`}
      >
        {label}
      </label>

      <div className="relative">
        <MapPin
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#369e76]"
          aria-hidden="true"
        />
        <select
          id={id}
          value={selectedId}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-[44px] w-full appearance-none rounded-md border border-[#f6f2e9]/25 bg-[#032625] py-2.5 pr-10 pl-10 text-sm font-medium text-[#f6f2e9] transition-colors hover:border-[#f6f2e9]/45 focus:border-[#369e76] focus:outline-none"
        >
          {RESTAURANTS.map((restaurant) => (
            <option
              key={restaurant.id}
              value={restaurant.id}
              className="bg-[#032625] text-[#f6f2e9]"
            >
              {restaurant.name}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#c2d4d0]"
          aria-hidden="true"
        />
      </div>

      {active && (
        <p
          className={`mt-1.5 text-xs text-[#c2d4d0] ${
            centered ? 'text-center' : ''
          }`}
        >
          {active.location}
        </p>
      )}
    </div>
  );
}
