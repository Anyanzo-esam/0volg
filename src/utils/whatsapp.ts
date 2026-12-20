import {
  RESTAURANT_CONFIG,
  RESTAURANT_WHATSAPP_NUMBER,
  type MenuItem,
  type RestaurantOption,
} from '../config/restaurant';

export type CartState = Record<string, number>;

export interface OrderLine {
  item: MenuItem;
  quantity: number;
  subtotal: number;
}

export function formatCurrency(amount: number): string {
  return `${RESTAURANT_CONFIG.currencySymbol}${amount.toFixed(2)}`;
}

export function buildOrderLines(
  menuItems: MenuItem[],
  cart: CartState
): OrderLine[] {
  return menuItems
    .filter((item) => (cart[item.id] ?? 0) > 0)
    .map((item) => {
      const quantity = cart[item.id];
      return {
        item,
        quantity,
        subtotal: item.price * quantity,
      };
    });
}

export function calculateOrderTotal(lines: OrderLine[]): number {
  return lines.reduce((sum, line) => sum + line.subtotal, 0);
}

export function countOrderItems(cart: CartState): number {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

/**
 * Generates the exact WhatsApp message format specified for 0volG orders,
 * including the chosen restaurant when selected.
 */
export function buildWhatsAppOrderMessage(
  lines: OrderLine[],
  restaurant?: RestaurantOption
): string {
  const total = calculateOrderTotal(lines);

  const itemsBlock = lines
    .map((line, index) => {
      return [
        `${index + 1}. ${line.item.name}`,
        `   Quantity: ${line.quantity}`,
        `   Unit price: ${formatCurrency(line.item.price)}`,
        `   Subtotal: ${formatCurrency(line.subtotal)}`,
      ].join('\n');
    })
    .join('\n\n');

  const restaurantLines = restaurant
    ? [`RESTAURANT: ${restaurant.name} (${restaurant.location})`, '']
    : [];

  return [
    `Hello ${RESTAURANT_CONFIG.name}! I'd like to place an order.`,
    '',
    ...restaurantLines,
    'MY ORDER:',
    '',
    itemsBlock,
    '',
    `TOTAL: ${formatCurrency(total)}`,
    '',
    'Please confirm my order. Thank you!',
  ].join('\n');
}

/**
 * Builds the official WhatsApp click-to-chat URL with pre-filled encoded message.
 * Uses the selected restaurant's number if configured, otherwise the default number.
 */
export function buildWhatsAppUrl(
  message: string,
  restaurant?: RestaurantOption
): string {
  const rawNumber = restaurant?.whatsappNumber || RESTAURANT_WHATSAPP_NUMBER;
  const cleanNumber = rawNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function buildDirectWhatsAppUrl(restaurant?: RestaurantOption): string {
  const rawNumber = restaurant?.whatsappNumber || RESTAURANT_WHATSAPP_NUMBER;
  const cleanNumber = rawNumber.replace(/\D/g, '');
  const greeting = encodeURIComponent(
    `Hello ${restaurant ? restaurant.name : RESTAURANT_CONFIG.name}! I have a question about the menu.`
  );
  return `https://wa.me/${cleanNumber}?text=${greeting}`;
}
