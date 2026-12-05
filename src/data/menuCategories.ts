export interface FeaturedMenuItem {
  name: string;
  price: number;
}

export interface MenuCategoryCardData {
  id: string;
  name: string;
  image: string;
  priceFrom: number;
  priceTo: number;
  featuredItems: [FeaturedMenuItem] | [FeaturedMenuItem, FeaturedMenuItem];
  note?: string;
}

export const MENU_CATEGORIES_DATA: MenuCategoryCardData[] = [
  {
    id: "coffee",
    name: "Coffee",
    image: "/images/menu/coffee.webp",
    priceFrom: 45,
    priceTo: 79,
    featuredItems: [
      { name: "Mini Coffee", price: 45 },
      { name: "Nescafe", price: 79 },
    ],
  },
  {
    id: "country-bean-flavours",
    name: "Country Bean Flavours",
    image: "/images/menu/country-bean-flavours.webp",
    priceFrom: 129,
    priceTo: 139,
    featuredItems: [
      { name: "Caramel", price: 129 },
      { name: "Hazelnut", price: 139 },
    ],
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    image: "/images/menu/cold-coffee.webp",
    priceFrom: 159,
    priceTo: 199,
    featuredItems: [
      { name: "Cold Coffee", price: 159 },
      { name: "Hazelnut Cold Coffee With Ice Cream", price: 199 },
    ],
  },
  {
    id: "ice-tea",
    name: "Ice Tea",
    image: "/images/menu/ice-tea.webp",
    priceFrom: 139,
    priceTo: 149,
    featuredItems: [
      { name: "Lemon Ice Tea", price: 139 },
      { name: "Blue Ice Tea", price: 149 },
    ],
  },
  {
    id: "tea",
    name: "Tea",
    image: "/images/menu/tea.webp",
    priceFrom: 59,
    priceTo: 189,
    featuredItems: [
      { name: "Masala Tea", price: 69 },
      { name: "Dark Chocolate", price: 189 },
    ],
  },
  {
    id: "chinese",
    name: "Chinese",
    image: "/images/menu/chinese.webp",
    priceFrom: 229,
    priceTo: 249,
    featuredItems: [
      { name: "Paneer Chilly", price: 239 },
      { name: "Egg Chilly", price: 249 },
    ],
  },
  {
    id: "momos",
    name: "Momos",
    image: "/images/menu/momos.webp",
    priceFrom: 149,
    priceTo: 199,
    featuredItems: [
      { name: "Veg Momos", price: 149 },
      { name: "Schezwan Momos", price: 199 },
    ],
  },
  {
    id: "rice",
    name: "Rice",
    image: "/images/menu/rice.webp",
    priceFrom: 189,
    priceTo: 229,
    featuredItems: [
      { name: "Burnt Garlic Fried Rice", price: 199 },
      { name: "Schezwan Fried Rice", price: 229 },
    ],
  },
  {
    id: "noodles",
    name: "Noodles",
    image: "/images/menu/noodles.webp",
    priceFrom: 229,
    priceTo: 259,
    featuredItems: [
      { name: "Veg Hakka Noodles", price: 229 },
      { name: "Egg Noodles", price: 259 },
    ],
  },
  {
    id: "ice-creams",
    name: "Ice Creams",
    image: "/images/menu/ice-creams.webp",
    priceFrom: 109,
    priceTo: 119,
    note: "2-Scoops",
    featuredItems: [
      { name: "Strawberry", price: 109 },
      { name: "Chocolate", price: 119 },
    ],
  },
  {
    id: "waffles",
    name: "Waffles",
    image: "/images/menu/waffle.webp",
    priceFrom: 189,
    priceTo: 209,
    featuredItems: [
      { name: "Banana Nut Waffle", price: 189 },
      { name: "Nutella Waffle", price: 209 },
    ],
  },
  {
    id: "beverages",
    name: "Beverages",
    image: "/images/menu/beverages.webp",
    priceFrom: 10,
    priceTo: 50,
    featuredItems: [
      { name: "Water 1 Ltr", price: 20 },
      { name: "Pepsi 250 ml", price: 50 },
    ],
  },
  {
    id: "appetizers",
    name: "Appetizers",
    image: "/images/menu/appetizers.webp",
    priceFrom: 129,
    priceTo: 209,
    featuredItems: [
      { name: "French Fries", price: 129 },
      { name: "Crunchy Mexican Nachos", price: 209 },
    ],
  },
  {
    id: "sandwiches",
    name: "Sandwiches",
    image: "/images/menu/sandwiches.webp",
    priceFrom: 139,
    priceTo: 199,
    featuredItems: [
      { name: "Veg Grill Sandwich", price: 139 },
      { name: "Veg Club Sandwich", price: 199 },
    ],
  },
  {
    id: "lasagna",
    name: "Lasagna",
    image: "/images/menu/lasagna.webp",
    priceFrom: 289,
    priceTo: 309,
    featuredItems: [
      { name: "Cheesy Veg Lasagna", price: 289 },
      { name: "Egg Lasagna", price: 309 },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    image: "/images/menu/desserts.webp",
    priceFrom: 60,
    priceTo: 229,
    featuredItems: [
      { name: "Choco Lava", price: 109 },
      { name: "Death By Chocolate", price: 229 },
    ],
  },
  {
    id: "mojitos",
    name: "Mojitos",
    image: "/images/menu/mojitos.webp",
    priceFrom: 109,
    priceTo: 189,
    featuredItems: [
      { name: "Virgin Mojito", price: 159 },
      { name: "Cranberry Mojito", price: 189 },
    ],
  },
  {
    id: "shakes",
    name: "Shakes",
    image: "/images/menu/shakes.webp",
    priceFrom: 129,
    priceTo: 209,
    featuredItems: [
      { name: "Oreo Milkshake", price: 129 },
      { name: "Nutella Thick Shake", price: 209 },
    ],
  },
  {
    id: "maggi",
    name: "Maggi",
    image: "/images/menu/maggi.webp",
    priceFrom: 109,
    priceTo: 169,
    featuredItems: [
      { name: "Plain Maggi", price: 109 },
      { name: "Paneer Maggi", price: 169 },
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    image: "/images/menu/pasta.webp",
    priceFrom: 209,
    priceTo: 249,
    featuredItems: [
      { name: "Creamy White Sauce Pasta", price: 209 },
      { name: "Spaghetti Aglio E Olio", price: 249 },
    ],
  },
  {
    id: "burgers",
    name: "Burgers",
    image: "/images/menu/burgers.webp",
    priceFrom: 159,
    priceTo: 189,
    featuredItems: [
      { name: "Veg Patty Burger", price: 159 },
      { name: "Egg Tawa Burger", price: 189 },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    image: "/images/menu/pizza.webp",
    priceFrom: 179,
    priceTo: 229,
    note: '7" Pizza',
    featuredItems: [
      { name: "Margherita Pizza", price: 189 },
      { name: "Tandoori Paneer Pizza", price: 229 },
    ],
  },
  {
    id: "wraps",
    name: "Wraps",
    image: "/images/menu/wraps.webp",
    priceFrom: 139,
    priceTo: 189,
    featuredItems: [
      { name: "Veg Wrap", price: 139 },
      { name: "Mushroom Tortilla Wrap", price: 189 },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    image: "/images/menu/soups.webp",
    priceFrom: 125,
    priceTo: 139,
    featuredItems: [
      { name: "Manchow Soup", price: 125 },
      { name: "Cream Of Mushroom Soup", price: 139 },
    ],
  },
];

export const HOMEPAGE_FEATURED_CATEGORY_IDS = [
  "coffee",
  "pizza",
  "pasta",
  "desserts",
] as const;
