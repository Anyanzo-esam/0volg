/**
 * =========================================================================
 *  0volG — SINGLE SOURCE OF TRUTH CONFIGURATION
 * =========================================================================
 *  Edit this file to update:
 *   1. The restaurant's WhatsApp number (`RESTAURANT_WHATSAPP_NUMBER`)
 *   2. Contact display number, tagline, and opening hours
 *   3. Menu items (name, description, price, photo, and optional highlight)
 * =========================================================================
 */

/**
 * WhatsApp number in INTERNATIONAL format:
 * - Digits only
 * - NO "+" sign, NO spaces, NO dashes, NO parentheses
 * - Example for local number 0780645026 with Uganda country code (+256):
 *   "256780645026"
 * - If your country code is different, replace "256" with your country code
 *   and remove the leading "0" from the local number.
 */
export const RESTAURANT_WHATSAPP_NUMBER = '256780645026';

export const RESTAURANT_CONFIG = {
  name: '0volG',
  tagline: 'Good food. Fucking Good Food. Made for you.',
  heroHeading: 'Welcome to 0volG',
  heroImage: '/src/assets/images/hero_0volg_spread_1797746597063.jpg',
  phoneDisplay: '0780645026',
  currencySymbol: '$',
  /**
   * Editable opening hours displayed in the footer.
   */
  openingHours: [
    { days: 'Monday – Friday', hours: '11:00 AM – 10:00 PM' },
    { days: 'Saturday – Sunday', hours: '12:00 PM – 11:00 PM' },
  ],
  copyrightYear: new Date().getFullYear(),
} as const;

export interface MenuItem {
  /** Unique identifier used for cart state within this restaurant */
  id: string;
  /** Menu item number displayed inside the emerald circle */
  number: number;
  /** Meal title */
  name: string;
  /** Concise appetizing description */
  description: string;
  /** Unit price in dollars (e.g., 17 means $17.00) */
  price: number;
  /** Local image path in /src/assets/images/ or /public/ */
  image: string;
  /** Accessible description for screen readers */
  imageAlt: string;
  /** Optional subtle highlight (e.g., "Best Seller") */
  highlight?: string;
}

export interface RestaurantOption {
  /** Unique identifier used for selection state */
  id: string;
  /** Restaurant or branch name shown in selector and WhatsApp order message */
  name: string;
  /** Short neighborhood, street, or location cue */
  location: string;
  /** Optional restaurant-specific WhatsApp number (international format, digits only). Falls back to RESTAURANT_WHATSAPP_NUMBER if omitted. */
  whatsappNumber?: string;
  /** Optional human-readable phone number shown beneath the Order button */
  phoneDisplay?: string;
  /** Menu items available specifically at this restaurant */
  menuItems: MenuItem[];
}

/**
 * Restaurants / branches customers can choose to order from.
 * Each restaurant has its own `menuItems` array.
 * Edit names, locations, optional WhatsApp numbers, or individual dishes here.
 */
export const RESTAURANTS: RestaurantOption[] = [
  {
    id: '0volg-main',
    name: '0volG Kitchen — Main',
    location: 'City Center',
    menuItems: [
      {
        id: 'carne-de-sol',
        number: 1,
        name: 'Carne de Sol',
        description:
          'Brazilian sun-dried beef, pan-seared and served with cassava and sautéed onions.',
        price: 17.0,
        image: '/src/assets/images/dish_carne_de_sol_1797746596389.jpg',
        imageAlt:
          'Carne de Sol — pan-seared Brazilian beef with sautéed onions and red peppers over white rice in a terracotta bowl',
        highlight: 'Best Seller',
      },
      {
        id: 'milanesa',
        number: 2,
        name: 'Milanesa',
        description:
          'Crispy breaded beef cutlet, golden fried and served with fries and lemon.',
        price: 15.5,
        image: '/src/assets/images/dish_milanesa_1797746599165.jpg',
        imageAlt:
          'Milanesa — crispy golden breaded beef cutlet garnished with parsley and lemon wedge on a matte white plate',
      },
      {
        id: 'biryani-indian-style',
        number: 3,
        name: 'Biryani (Indian Style)',
        description:
          'Fragrant basmati rice layered with spiced chicken, herbs, and fried onions.',
        price: 14.0,
        image: '/src/assets/images/dish_biryani_1797746599285.jpg',
        imageAlt:
          'Indian-style chicken biryani with saffron basmati rice, fried onions, and herbs in a ribbed terracotta bowl',
      },
      {
        id: 'chicken-karaage',
        number: 4,
        name: 'Chicken Karaage',
        description:
          'Japanese-style marinated chicken, deep-fried to crispy perfection.',
        price: 12.5,
        image: '/src/assets/images/dish_chicken_karaage_1797746600139.jpg',
        imageAlt:
          'Chicken Karaage — glazed crispy fried chicken with sesame seeds, broccoli, and herbed rice in a walnut wood bowl',
      },
      {
        id: 'butter-chicken',
        number: 5,
        name: 'Butter Chicken',
        description:
          'Tender chicken in a creamy tomato-based curry, served with warm naan bread.',
        price: 13.5,
        image: '/src/assets/images/dish_butter_chicken_1797746597656.jpg',
        imageAlt:
          'Butter Chicken — tender chicken in velvety spiced tomato curry swirled with cream and cilantro in a white bowl',
      },
    ],
  },
  {
    id: '0volg-kololo',
    name: '0volG Kitchen — Kololo',
    location: 'Kololo Terrace',
    menuItems: [
      {
        id: 'kololo-butter-chicken',
        number: 1,
        name: 'Butter Chicken Masala',
        description:
          'Slow-simmered chicken in velvety spiced tomato butter sauce with fresh cilantro and warm naan.',
        price: 14.5,
        image: '/src/assets/images/dish_butter_chicken_1797746597656.jpg',
        imageAlt:
          'Butter Chicken Masala — creamy spiced tomato curry garnished with fresh cilantro in a matte white bowl',
        highlight: 'House Favorite',
      },
      {
        id: 'kololo-carne-de-sol',
        number: 2,
        name: 'Charcoal Carne de Sol',
        description:
          'Flame-seared beef cubes tossed with charred bell peppers, sweet onions, and steamed jasmine rice.',
        price: 18.0,
        image: '/src/assets/images/dish_carne_de_sol_1797746596389.jpg',
        imageAlt:
          'Charcoal Carne de Sol — flame-seared beef cubes with onions and red bell peppers over rice',
      },
      {
        id: 'kololo-royal-biryani',
        number: 3,
        name: 'Royal Chicken Biryani',
        description:
          'Aromatic saffron basmati layered with roasted spiced chicken, caramelized shallots, and mint.',
        price: 15.0,
        image: '/src/assets/images/dish_biryani_1797746599285.jpg',
        imageAlt:
          'Royal Chicken Biryani — saffron basmati rice with roasted chicken and herbs in a terracotta bowl',
      },
      {
        id: 'kololo-karaage',
        number: 4,
        name: 'Sesame Karaage Bowl',
        description:
          'Double-fried crispy chicken bites glazed in savory soy-ginger sauce over herbed rice and broccoli.',
        price: 13.0,
        image: '/src/assets/images/dish_chicken_karaage_1797746600139.jpg',
        imageAlt:
          'Sesame Karaage Bowl — glazed crispy chicken with sesame seeds, broccoli, and herbed rice',
      },
    ],
  },
  {
    id: '0volg-ntinda',
    name: '0volG Kitchen — Ntinda',
    location: 'Ntinda Crossing',
    menuItems: [
      {
        id: 'ntinda-karaage',
        number: 1,
        name: 'Crispy Chicken Karaage',
        description:
          'Street-style marinated chicken pieces fried golden with toasted sesame and steamed greens.',
        price: 11.5,
        image: '/src/assets/images/dish_chicken_karaage_1797746600139.jpg',
        imageAlt:
          'Crispy Chicken Karaage — golden fried glazed chicken with broccoli and herbed rice in a walnut bowl',
        highlight: 'Best Seller',
      },
      {
        id: 'ntinda-milanesa',
        number: 2,
        name: 'Golden Beef Milanesa',
        description:
          'Thinly pounded breaded beef cutlet fried crisp and finished with parsley, grated cheese, and lemon.',
        price: 14.5,
        image: '/src/assets/images/dish_milanesa_1797746599165.jpg',
        imageAlt:
          'Golden Beef Milanesa — crispy breaded beef cutlet with parsley and lemon wedge',
      },
      {
        id: 'ntinda-biryani',
        number: 3,
        name: 'Spice Route Biryani',
        description:
          'Hearty spiced chicken and long-grain basmati finished with crispy fried onions and cool raita.',
        price: 13.0,
        image: '/src/assets/images/dish_biryani_1797746599285.jpg',
        imageAlt:
          'Spice Route Biryani — fragrant chicken biryani served in a terracotta bowl',
      },
      {
        id: 'ntinda-beef-plate',
        number: 4,
        name: 'Sun-Dried Beef Plate',
        description:
          'Savory seared beef strips with sautéed peppers, caramelized onions, and warm white rice.',
        price: 16.0,
        image: '/src/assets/images/dish_carne_de_sol_1797746596389.jpg',
        imageAlt:
          'Sun-Dried Beef Plate — pan-seared beef with onions and red peppers over white rice',
      },
    ],
  },
  {
    id: '0volg-entebbe',
    name: '0volG Kitchen — Entebbe',
    location: 'Airport Road',
    menuItems: [
      {
        id: 'entebbe-biryani',
        number: 1,
        name: 'Lakeside Chicken Biryani',
        description:
          'Fragrant saffron and cardamom rice layered with spiced chicken, fresh herbs, and fried onions.',
        price: 14.5,
        image: '/src/assets/images/dish_biryani_1797746599285.jpg',
        imageAlt:
          'Lakeside Chicken Biryani — spiced chicken and saffron basmati rice in a terracotta bowl',
        highlight: 'Chef Pick',
      },
      {
        id: 'entebbe-milanesa',
        number: 2,
        name: 'Herb-Crusted Milanesa',
        description:
          'Crispy golden beef cutlet topped with fresh garden parsley and a bright squeeze of lemon.',
        price: 16.0,
        image: '/src/assets/images/dish_milanesa_1797746599165.jpg',
        imageAlt:
          'Herb-Crusted Milanesa — golden breaded beef cutlet garnished with parsley and lemon',
      },
      {
        id: 'entebbe-butter-chicken',
        number: 3,
        name: 'Creamy Butter Chicken',
        description:
          'Tender marinated chicken simmered in rich tomato butter gravy and topped with fresh cream.',
        price: 13.5,
        image: '/src/assets/images/dish_butter_chicken_1797746597656.jpg',
        imageAlt:
          'Creamy Butter Chicken — velvety orange tomato curry swirled with cream in a ceramic bowl',
      },
    ],
  },
];
