import { useMemo, useState } from 'react';
import { RESTAURANTS, type MenuItem } from './config/restaurant';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MenuCard } from './components/MenuCard';
import { OrderDrawer } from './components/OrderDrawer';
import { OrderSummary } from './components/OrderSummary';
import { RestaurantSelector } from './components/RestaurantSelector';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  buildOrderLines,
  calculateOrderTotal,
  countOrderItems,
  formatCurrency,
  type CartState,
} from './utils/whatsapp';

export default function App() {
  const [cartsByRestaurant, setCartsByRestaurant] = useState<
    Record<string, CartState>
  >({});
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string>(
    RESTAURANTS[0].id
  );
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const selectedRestaurant = useMemo(
    () =>
      RESTAURANTS.find((restaurant) => restaurant.id === selectedRestaurantId) ??
      RESTAURANTS[0],
    [selectedRestaurantId]
  );
  const cart = useMemo(
    () => cartsByRestaurant[selectedRestaurant.id] ?? {},
    [cartsByRestaurant, selectedRestaurant.id]
  );
  const orderLines = useMemo(
    () => buildOrderLines(selectedRestaurant.menuItems, cart),
    [selectedRestaurant.menuItems, cart]
  );
  const itemCount = useMemo(() => countOrderItems(cart), [cart]);
  const total = useMemo(() => calculateOrderTotal(orderLines), [orderLines]);

  const handleAddToOrder = (item: MenuItem, quantity: number) => {
    setCartsByRestaurant((prev) => {
      const current = prev[selectedRestaurant.id] ?? {};
      return {
        ...prev,
        [selectedRestaurant.id]: {
          ...current,
          [item.id]: Math.min(99, (current[item.id] ?? 0) + quantity),
        },
      };
    });
  };

  const handleUpdateQty = (itemId: string, nextQty: number) => {
    setCartsByRestaurant((prev) => {
      const current = { ...(prev[selectedRestaurant.id] ?? {}) };
      if (nextQty <= 0) {
        delete current[itemId];
      } else {
        current[itemId] = Math.min(99, nextQty);
      }
      return {
        ...prev,
        [selectedRestaurant.id]: current,
      };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCartsByRestaurant((prev) => {
      const current = { ...(prev[selectedRestaurant.id] ?? {}) };
      delete current[itemId];
      return {
        ...prev,
        [selectedRestaurant.id]: current,
      };
    });
  };

  const handleClearOrder = () => {
    setCartsByRestaurant((prev) => ({
      ...prev,
      [selectedRestaurant.id]: {},
    }));
  };

  return (
    <div id="top" className="min-h-screen bg-[#043433] text-[#f6f2e9]">
      <Header
        itemCount={itemCount}
        onOpenOrder={() => setIsOrderOpen(true)}
      />

      <main className={itemCount > 0 ? 'pb-20 md:pb-0' : ''}>
        {/* Menu Section — inspired directly by the editorial poster composition */}
        <section
          id="menu"
          className="scroll-mt-20 bg-[#043433] py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            {/* Restaurant switcher placed prominently above the menu */}
            <div className="mb-12 flex justify-center border-b border-[#f6f2e9]/15 pb-8 sm:mb-14">
              <RestaurantSelector
                id="menu-restaurant-select"
                selectedId={selectedRestaurant.id}
                onChange={setSelectedRestaurantId}
                label="Choose restaurant"
                centered
              />
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
              {/* Top-left editorial poster title matching the reference menu rhythm */}
              <div className="flex flex-col items-center justify-center text-center lg:py-8">
                <div className="relative inline-flex flex-col items-center pt-12 pb-2">
                  {/* Soft rising cream & golden-yellow smoke wisps with subtle ember sparks */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -top-4 bottom-2 overflow-visible"
                  >
                    <span
                      className="menu-smoke-wisp left-[8%] h-16 w-20"
                      style={
                        {
                          '--smoke-drift': '-14px',
                          '--smoke-duration': '4.9s',
                          '--smoke-delay': '0s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-smoke-wisp menu-smoke-wisp-yellow left-[22%] h-16 w-22"
                      style={
                        {
                          '--smoke-drift': '15px',
                          '--smoke-duration': '5.6s',
                          '--smoke-delay': '-1.4s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-smoke-wisp left-[40%] h-18 w-24"
                      style={
                        {
                          '--smoke-drift': '-12px',
                          '--smoke-duration': '4.6s',
                          '--smoke-delay': '-2.8s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-smoke-wisp menu-smoke-wisp-yellow left-[56%] h-16 w-22"
                      style={
                        {
                          '--smoke-drift': '16px',
                          '--smoke-duration': '5.3s',
                          '--smoke-delay': '-0.7s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-smoke-wisp left-[70%] h-16 w-20"
                      style={
                        {
                          '--smoke-drift': '-10px',
                          '--smoke-duration': '5.9s',
                          '--smoke-delay': '-2.2s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-ember left-[18%] h-1.5 w-1.5"
                      style={
                        {
                          '--ember-drift': '10px',
                          '--ember-duration': '3.8s',
                          '--ember-delay': '-0.4s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-ember left-[36%] h-2 w-2"
                      style={
                        {
                          '--ember-drift': '-12px',
                          '--ember-duration': '4.5s',
                          '--ember-delay': '-2.1s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-ember left-[54%] h-1.5 w-1.5"
                      style={
                        {
                          '--ember-drift': '14px',
                          '--ember-duration': '4.1s',
                          '--ember-delay': '-1.2s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-ember left-[68%] h-1.5 w-1.5"
                      style={
                        {
                          '--ember-drift': '-9px',
                          '--ember-duration': '4.8s',
                          '--ember-delay': '-3.0s',
                        } as React.CSSProperties
                      }
                    />
                    <span
                      className="menu-ember left-[80%] h-2 w-2"
                      style={
                        {
                          '--ember-drift': '8px',
                          '--ember-duration': '3.9s',
                          '--ember-delay': '-1.8s',
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  <h2
                    className="font-casual relative z-10 inline-block select-none border-b border-[#f6f2e9]/75 pb-2.5 text-center font-normal leading-none tracking-[0.02em] text-[#f6f2e9]"
                    style={{ fontSize: 'clamp(3.75rem, 7vw, 6rem)' }}
                  >
                    The Menu
                  </h2>
                </div>

                <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#c2d4d0]">
                  Viewing the menu for <span className="font-semibold text-[#f6f2e9]">{selectedRestaurant.name}</span>. Adjust quantities and send your order straight to WhatsApp.
                </p>
              </div>

              {selectedRestaurant.menuItems.map((item) => (
                <MenuCard
                  key={`${selectedRestaurant.id}-${item.id}`}
                  item={item}
                  inOrderQty={cart[item.id] ?? 0}
                  onAddToOrder={handleAddToOrder}
                  onOpenOrder={() => setIsOrderOpen(true)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Inline Order Review & WhatsApp Checkout Section */}
        <section
          id="order"
          className="scroll-mt-20 border-t border-[#f6f2e9]/12 bg-[#032625]/60 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-medium tracking-tight text-[#f6f2e9] sm:text-4xl">
                  Your Order
                </h2>
                <p className="mt-2 text-sm text-[#c2d4d0]">
                  No account required. Review your total and send directly via WhatsApp.
                </p>
              </div>
              {itemCount > 0 && (
                <span className="text-sm font-medium tabular-nums text-[#c2d4d0]">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} selected
                </span>
              )}
            </div>

            <OrderSummary
              lines={orderLines}
              selectedRestaurant={selectedRestaurant}
              onSelectRestaurant={setSelectedRestaurantId}
              selectorId="inline-restaurant-select"
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onClearOrder={handleClearOrder}
            />
          </div>
        </section>
      </main>

      <Footer selectedRestaurant={selectedRestaurant} />

      {/* Compact mobile sticky order bar — only shown when cart has items, <= 60px tall */}
      {itemCount > 0 && (
        <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#f6f2e9]/15 bg-[#032625]/96 px-4 py-2.5 backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={() => setIsOrderOpen(true)}
            className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md bg-[#2e8b67] px-4 py-2.5 text-sm font-semibold text-[#f6f2e9] transition-colors hover:bg-[#369e76]"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Order ({itemCount})</span>
            </span>
            <span className="tabular-nums whitespace-nowrap shrink-0">
              {formatCurrency(total)}
            </span>
          </button>
        </div>
      )}

      <OrderDrawer
        isOpen={isOrderOpen}
        lines={orderLines}
        selectedRestaurant={selectedRestaurant}
        onSelectRestaurant={setSelectedRestaurantId}
        onClose={() => setIsOrderOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearOrder={handleClearOrder}
      />
    </div>
  );
}
