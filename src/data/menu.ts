export type DietaryTag = "veg" | "egg";
export type MenuLocationKey = "tumakuru" | "mysuru";

export type MenuCategoryName =
  | "Coffee"
  | "Country Bean Flavours"
  | "Cold Coffee"
  | "Ice Tea"
  | "Tea"
  | "Chinese"
  | "Momos"
  | "Rice"
  | "Noodles"
  | "Ice Creams"
  | "Waffles"
  | "Beverages"
  | "Appetizers"
  | "Sandwiches"
  | "Lasagna"
  | "Desserts"
  | "Mojitos"
  | "Shakes"
  | "Maggi"
  | "Pasta"
  | "Burgers"
  | "Pizza"
  | "Wraps"
  | "Soups";

export interface MenuCategoryMeta {
  name: MenuCategoryName;
  group: "Brew & Sip" | "Quick Bites & Bowls" | "Mains & Comfort" | "Sweet Finishes";
  subtitle: string;
  note?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryName;
  price: number;
  description?: string;
  dietary?: DietaryTag;
  isBestseller?: boolean;
  availableAt: MenuLocationKey[];
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    name: "Coffee",
    group: "Brew & Sip",
    subtitle: "Hot brews & everyday cafe classics",
  },
  {
    name: "Country Bean Flavours",
    group: "Brew & Sip",
    subtitle: "Flavoured Country Bean coffee selections",
  },
  {
    name: "Cold Coffee",
    group: "Brew & Sip",
    subtitle: "Chilled blended coffees, with or without ice cream",
  },
  {
    name: "Ice Tea",
    group: "Brew & Sip",
    subtitle: "Crisp chilled teas for warm afternoons",
  },
  {
    name: "Tea",
    group: "Brew & Sip",
    subtitle: "Spiced infusions & rich hot chocolates",
  },
  {
    name: "Mojitos",
    group: "Brew & Sip",
    subtitle: "Minty coolers, sodas & refreshing mocktails",
  },
  {
    name: "Shakes",
    group: "Brew & Sip",
    subtitle: "Creamy milkshakes & thick blended shakes",
  },
  {
    name: "Beverages",
    group: "Brew & Sip",
    subtitle: "Bottled water & chilled aerated drinks",
  },
  {
    name: "Appetizers",
    group: "Quick Bites & Bowls",
    subtitle: "Fries, nachos, garlic bread & crispy starters",
  },
  {
    name: "Momos",
    group: "Quick Bites & Bowls",
    subtitle: "Steamed, fried & tossed momos",
  },
  {
    name: "Chinese",
    group: "Quick Bites & Bowls",
    subtitle: "Dry & saucy Indo-Chinese favourites",
  },
  {
    name: "Rice",
    group: "Quick Bites & Bowls",
    subtitle: "Wok-tossed fried rice & jeera rice",
  },
  {
    name: "Noodles",
    group: "Quick Bites & Bowls",
    subtitle: "Hakka, Schezwan & chilli garlic noodles",
  },
  {
    name: "Soups",
    group: "Quick Bites & Bowls",
    subtitle: "Warm comforting bowls",
  },
  {
    name: "Maggi",
    group: "Quick Bites & Bowls",
    subtitle: "Classic cafe-style Maggi bowls",
  },
  {
    name: "Sandwiches",
    group: "Mains & Comfort",
    subtitle: "Grilled, club & dessert sandwiches",
    note: "Extra Mayo ₹20 · Extra Cheese ₹35",
  },
  {
    name: "Burgers",
    group: "Mains & Comfort",
    subtitle: "Freshly stacked patties & toasted buns",
  },
  {
    name: "Pizza",
    group: "Mains & Comfort",
    subtitle: '7" handcrafted cafe pizzas',
  },
  {
    name: "Pasta",
    group: "Mains & Comfort",
    subtitle: "Rich sauces, herbs & tossed pasta",
  },
  {
    name: "Lasagna",
    group: "Mains & Comfort",
    subtitle: "Oven-baked layered lasagna",
  },
  {
    name: "Wraps",
    group: "Mains & Comfort",
    subtitle: "Rolled wraps & kathi rolls",
  },
  {
    name: "Desserts",
    group: "Sweet Finishes",
    subtitle: "Brownies, choco lava, sundaes & signature sweets",
    note: "For any extra topping ₹35",
  },
  {
    name: "Waffles",
    group: "Sweet Finishes",
    subtitle: "Warm crisp waffles & loaded sundaes",
  },
  {
    name: "Ice Creams",
    group: "Sweet Finishes",
    subtitle: "2-scoop classic ice cream servings",
  },
];

const BOTH: MenuLocationKey[] = ["tumakuru", "mysuru"];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Coffee
  { id: "coffee-mini-coffee", name: "Mini Coffee", category: "Coffee", price: 45, dietary: "veg", availableAt: BOTH },
  { id: "coffee-levista-special", name: "Levista Special", category: "Coffee", price: 69, dietary: "veg", availableAt: BOTH },
  { id: "coffee-nescafe", name: "Nescafe", category: "Coffee", price: 79, dietary: "veg", availableAt: BOTH },

  // 2. Country Bean Flavours
  { id: "cb-caramel", name: "Caramel", category: "Country Bean Flavours", price: 129, dietary: "veg", availableAt: BOTH },
  { id: "cb-hazelnut", name: "Hazelnut", category: "Country Bean Flavours", price: 139, dietary: "veg", availableAt: BOTH },

  // 3. Cold Coffee
  { id: "cc-cold-coffee", name: "Cold Coffee", category: "Cold Coffee", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "cc-caramel", name: "Caramel Cold Coffee", category: "Cold Coffee", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "cc-hazelnut", name: "Hazelnut Cold Coffee", category: "Cold Coffee", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "cc-with-ice-cream", name: "Cold Coffee With Ice Cream", category: "Cold Coffee", price: 189, dietary: "veg", availableAt: BOTH },
  { id: "cc-hazelnut-ice-cream", name: "Hazelnut Cold Coffee With Ice Cream", category: "Cold Coffee", price: 199, dietary: "veg", availableAt: BOTH },
  { id: "cc-caramel-ice-cream", name: "Caramel Cold Coffee With Ice Cream", category: "Cold Coffee", price: 199, dietary: "veg", availableAt: BOTH },

  // 4. Ice Tea
  { id: "it-lemon", name: "Lemon Ice Tea", category: "Ice Tea", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "it-blue", name: "Blue Ice Tea", category: "Ice Tea", price: 149, dietary: "veg", availableAt: BOTH },

  // 5. Tea
  { id: "tea-lemon", name: "Lemon Tea", category: "Tea", price: 59, dietary: "veg", availableAt: BOTH },
  { id: "tea-ginger", name: "Ginger Tea", category: "Tea", price: 69, dietary: "veg", availableAt: BOTH },
  { id: "tea-masala", name: "Masala Tea", category: "Tea", price: 69, dietary: "veg", availableAt: BOTH },
  { id: "tea-honey-mint", name: "Honey Mint Tea", category: "Tea", price: 69, dietary: "veg", availableAt: BOTH },
  { id: "tea-hersheys-hot-choc", name: "Hersheys Hot Chocolate", category: "Tea", price: 179, dietary: "veg", availableAt: BOTH },
  { id: "tea-dark-chocolate", name: "Dark Chocolate", category: "Tea", price: 189, dietary: "veg", availableAt: BOTH },

  // 6. Chinese
  { id: "chi-mushroom-pepper-dry", name: "Mushroom Pepper Dry", category: "Chinese", price: 229, dietary: "veg", availableAt: BOTH },
  { id: "chi-paneer-chilly", name: "Paneer Chilly", category: "Chinese", price: 239, dietary: "veg", availableAt: BOTH },
  { id: "chi-egg-chilly", name: "Egg Chilly", category: "Chinese", price: 249, dietary: "egg", availableAt: BOTH },
  { id: "chi-baby-corn-manchurian", name: "Baby Corn Manchurian", category: "Chinese", price: 229, dietary: "veg", availableAt: BOTH },

  // 7. Momos
  { id: "momo-veg", name: "Veg Momos", category: "Momos", price: 149, dietary: "veg", availableAt: BOTH },
  { id: "momo-veg-fried", name: "Veg Fried Momos", category: "Momos", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "momo-paneer", name: "Paneer Momos", category: "Momos", price: 179, dietary: "veg", availableAt: BOTH },
  { id: "momo-chilly-paneer-veg", name: "Chilly Paneer + Veg Momos", category: "Momos", price: 189, dietary: "veg", availableAt: BOTH },
  { id: "momo-creamy", name: "Creamy Momos", category: "Momos", price: 189, dietary: "veg", availableAt: BOTH },
  { id: "momo-schezwan", name: "Schezwan Momos", category: "Momos", price: 199, dietary: "veg", availableAt: BOTH },

  // 8. Rice
  { id: "rice-veg-fried", name: "Veg Fried Rice", category: "Rice", price: 199, dietary: "veg", availableAt: BOTH },
  { id: "rice-schezwan-fried", name: "Schezwan Fried Rice", category: "Rice", price: 229, dietary: "veg", availableAt: BOTH },
  { id: "rice-jeera", name: "Jeera Rice", category: "Rice", price: 189, dietary: "veg", availableAt: BOTH },
  { id: "rice-paneer-fried", name: "Paneer Fried Rice", category: "Rice", price: 219, dietary: "veg", availableAt: BOTH },
  { id: "rice-mushroom-fried", name: "Mushroom Fried Rice", category: "Rice", price: 219, dietary: "veg", availableAt: BOTH },
  { id: "rice-burnt-garlic-fried", name: "Burnt Garlic Fried Rice", category: "Rice", price: 199, dietary: "veg", availableAt: BOTH },
  { id: "rice-egg-fried", name: "Egg Fried Rice", category: "Rice", price: 229, dietary: "egg", availableAt: BOTH },

  // 9. Noodles
  { id: "noodle-veg-hakka", name: "Veg Hakka Noodles", category: "Noodles", price: 229, dietary: "veg", availableAt: BOTH },
  { id: "noodle-veg-schezwan", name: "Veg Schezwan Noodles", category: "Noodles", price: 249, dietary: "veg", availableAt: BOTH },
  { id: "noodle-egg", name: "Egg Noodles", category: "Noodles", price: 259, dietary: "egg", availableAt: BOTH },
  { id: "noodle-chilli-garlic", name: "Chilli Garlic Noodles", category: "Noodles", price: 249, dietary: "veg", availableAt: BOTH },

  // 10. Ice Creams (2-Scoops)
  { id: "ic-strawberry", name: "Strawberry", category: "Ice Creams", price: 109, description: "2-Scoops", dietary: "veg", availableAt: BOTH },
  { id: "ic-vanilla", name: "Vanilla", category: "Ice Creams", price: 109, description: "2-Scoops", dietary: "veg", availableAt: BOTH },
  { id: "ic-butterscotch", name: "Butterscotch", category: "Ice Creams", price: 119, description: "2-Scoops", dietary: "veg", availableAt: BOTH },
  { id: "ic-chocolate", name: "Chocolate", category: "Ice Creams", price: 119, description: "2-Scoops", dietary: "veg", availableAt: BOTH },

  // 11. Waffles
  { id: "waf-dark-choco", name: "Dark Choco Waffle", category: "Waffles", price: 199, description: "Dark Chocolate Hazelnut Syrup", dietary: "veg", availableAt: BOTH },
  { id: "waf-banana-nut", name: "Banana Nut Waffle", category: "Waffles", price: 189, description: "Banana, Maple Syrup, Cinnamon", dietary: "veg", availableAt: BOTH },
  { id: "waf-nutella", name: "Nutella Waffle", category: "Waffles", price: 209, dietary: "veg", availableAt: BOTH },
  { id: "waf-sundae", name: "Waffle Sundae", category: "Waffles", price: 199, description: "Three Flavoured Ice Cream with Dry Fruits", dietary: "veg", availableAt: BOTH },

  // 12. Beverages
  { id: "bev-water-05", name: "Water 0.5 Ltr", category: "Beverages", price: 10, dietary: "veg", availableAt: BOTH },
  { id: "bev-water-1", name: "Water 1 Ltr", category: "Beverages", price: 20, dietary: "veg", availableAt: BOTH },
  { id: "bev-7up", name: "7Up 250 ml", category: "Beverages", price: 50, dietary: "veg", availableAt: BOTH },
  { id: "bev-mountain-dew", name: "Mountain Dew 250 ml", category: "Beverages", price: 50, dietary: "veg", availableAt: BOTH },
  { id: "bev-pepsi", name: "Pepsi 250 ml", category: "Beverages", price: 50, dietary: "veg", availableAt: BOTH },

  // 13. Appetizers
  { id: "app-french-fries", name: "French Fries", category: "Appetizers", price: 129, dietary: "veg", availableAt: BOTH },
  { id: "app-french-fries-peri", name: "French Fries Peri Peri", category: "Appetizers", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "app-cheese-french-fries", name: "Cheese French Fries", category: "Appetizers", price: 149, dietary: "veg", availableAt: BOTH },
  { id: "app-garlic-fries", name: "Garlic Fries", category: "Appetizers", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "app-garlic-chilly-fries", name: "Garlic Chilly Fries", category: "Appetizers", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "app-chilly-garlic-bites", name: "Chilly Garlic Bites", category: "Appetizers", price: 129, dietary: "veg", availableAt: BOTH },
  { id: "app-potato-wedges", name: "Potato Wedges", category: "Appetizers", price: 149, dietary: "veg", availableAt: BOTH },
  { id: "app-cheese-shots", name: "Cheese Shots", category: "Appetizers", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "app-smileys", name: "Smileys", category: "Appetizers", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "app-garlic-bread", name: "Garlic Bread", category: "Appetizers", price: 129, dietary: "veg", availableAt: BOTH },
  { id: "app-cheese-garlic-bread", name: "Cheese Garlic Bread", category: "Appetizers", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "app-crispy-corn", name: "Crispy Corn", category: "Appetizers", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "app-cheese-kurkure", name: "Cheese Kur-Kure", category: "Appetizers", price: 199, dietary: "veg", availableAt: BOTH },
  { id: "app-paneer-kurkure", name: "Paneer Kur-Kure", category: "Appetizers", price: 199, dietary: "veg", availableAt: BOTH },
  { id: "app-chilly-cheese-toast", name: "Chilly Cheese Toast", category: "Appetizers", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "app-crunchy-mexican-nachos", name: "Crunchy Mexican Nachos", category: "Appetizers", price: 209, dietary: "veg", availableAt: BOTH },
  { id: "app-cheese-nachos", name: "Cheese Nachos", category: "Appetizers", price: 199, dietary: "veg", availableAt: BOTH },
  { id: "app-chilli-cheese-nachos", name: "Chilli Cheese Nachos", category: "Appetizers", price: 179, dietary: "veg", availableAt: BOTH },
  { id: "app-nachos-salsa", name: "Nachos & Salsa", category: "Appetizers", price: 189, dietary: "veg", availableAt: BOTH },

  // 14. Sandwiches
  { id: "sand-nutella-banana", name: "Nutella Banana Sandwich", category: "Sandwiches", price: 149, dietary: "veg", availableAt: BOTH },
  { id: "sand-veg-grill", name: "Veg Grill Sandwich", category: "Sandwiches", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "sand-veg-mayo", name: "Veg Mayo Sandwich", category: "Sandwiches", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "sand-paneer", name: "Paneer Sandwich", category: "Sandwiches", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "sand-corn-chilly-cheese", name: "Corn Chilly Cheese Sandwich", category: "Sandwiches", price: 149, dietary: "veg", availableAt: BOTH },
  { id: "sand-pizza", name: "Pizza Sandwich", category: "Sandwiches", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "sand-egg-french", name: "Egg French Sandwich", category: "Sandwiches", price: 159, dietary: "egg", availableAt: BOTH },
  { id: "sand-mushroom-spicy", name: "Mushroom Spicy Sandwich", category: "Sandwiches", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "sand-egg-club", name: "Egg Club Sandwich", category: "Sandwiches", price: 199, dietary: "egg", availableAt: BOTH },
  { id: "sand-veg-club", name: "Veg Club Sandwich", category: "Sandwiches", price: 199, dietary: "veg", availableAt: BOTH },

  // 15. Lasagna
  { id: "las-cheesy-veg", name: "Cheesy Veg Lasagna", category: "Lasagna", price: 289, dietary: "veg", availableAt: BOTH },
  { id: "las-mushroom", name: "Mushroom Lasagna", category: "Lasagna", price: 299, dietary: "veg", availableAt: BOTH },
  { id: "las-egg", name: "Egg Lasagna", category: "Lasagna", price: 309, dietary: "egg", availableAt: BOTH },

  // 16. Desserts
  { id: "des-choco-lava", name: "Choco Lava", category: "Desserts", price: 109, availableAt: BOTH },
  { id: "des-dutch-truffle", name: "Dutch Truffle", category: "Desserts", price: 119, availableAt: BOTH },
  { id: "des-brownies", name: "Brownies", category: "Desserts", price: 129, availableAt: BOTH },
  { id: "des-nutella-brownie", name: "Nutella Brownie", category: "Desserts", price: 189, availableAt: BOTH },
  { id: "des-sizzling-brownie", name: "Sizzling Brownie", category: "Desserts", price: 209, availableAt: BOTH },
  { id: "des-brownie-ice-cream", name: "Brownie With Ice Cream", category: "Desserts", price: 189, availableAt: BOTH },
  { id: "des-nutella-brownie-ice-cream", name: "Nutella Brownie With Ice Cream", category: "Desserts", price: 209, availableAt: BOTH },
  { id: "des-hot-choco-fudge", name: "Hot Choco Fudge", category: "Desserts", price: 179, availableAt: BOTH },
  { id: "des-choco-lava-ice-cream", name: "Choco Lava With Ice-Cream", category: "Desserts", price: 189, availableAt: BOTH },
  { id: "des-pan-cake-sushi", name: "Pan Cake Sushi", category: "Desserts", price: 229, availableAt: BOTH },
  { id: "des-extra-scoop", name: "Extra Scoop Of Ice Cream", category: "Desserts", price: 60, dietary: "veg", availableAt: BOTH },
  { id: "des-gudbud", name: "Gudbud", category: "Desserts", price: 209, dietary: "veg", availableAt: BOTH },
  { id: "des-death-by-chocolate", name: "Death By Chocolate", category: "Desserts", price: 229, availableAt: BOTH },
  { id: "des-banana-caramel-sundae", name: "Banana Caramel Sundae", category: "Desserts", price: 209, dietary: "veg", availableAt: BOTH },
  { id: "des-dry-fruit-duet", name: "Dry Fruit Duet", category: "Desserts", price: 229, dietary: "veg", availableAt: BOTH },
  { id: "des-choco-delight-sundae", name: "Choco Delight Sundae", category: "Desserts", price: 219, dietary: "veg", availableAt: BOTH },

  // 17. Mojitos
  { id: "moj-nimbu-soda", name: "Nimbu Soda", category: "Mojitos", price: 109, dietary: "veg", availableAt: BOTH },
  { id: "moj-green-mint", name: "Green Mint", category: "Mojitos", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "moj-spicy-sharbath", name: "Spicy Sharbath", category: "Mojitos", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "moj-kokum", name: "Kokum Mojito", category: "Mojitos", price: 189, dietary: "veg", availableAt: BOTH },
  { id: "moj-champion-mocktail", name: "Champion Mocktail", category: "Mojitos", price: 179, dietary: "veg", availableAt: BOTH },
  { id: "moj-virgin", name: "Virgin Mojito", category: "Mojitos", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "moj-cranberry", name: "Cranberry Mojito", category: "Mojitos", price: 189, dietary: "veg", availableAt: BOTH },

  // 18. Shakes
  { id: "shk-oreo", name: "Oreo Milkshake", category: "Shakes", price: 129, dietary: "veg", availableAt: BOTH },
  { id: "shk-vanilla", name: "Vanilla Milkshake", category: "Shakes", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "shk-strawberry", name: "Strawberry Milkshake", category: "Shakes", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "shk-butterscotch", name: "Butterscotch Milkshake", category: "Shakes", price: 149, dietary: "veg", availableAt: BOTH },
  { id: "shk-chocolate", name: "Chocolate Milkshake", category: "Shakes", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "shk-kitkat", name: "Kit Kat Shake", category: "Shakes", price: 189, dietary: "veg", availableAt: BOTH },
  { id: "shk-fruit-punch", name: "Fruit Punch", category: "Shakes", price: 189, dietary: "veg", availableAt: BOTH },
  { id: "shk-nutella-thick", name: "Nutella Thick Shake", category: "Shakes", price: 209, dietary: "veg", availableAt: BOTH },

  // 19. Maggi
  { id: "mag-plain", name: "Plain Maggi", category: "Maggi", price: 109, dietary: "veg", availableAt: BOTH },
  { id: "mag-vegetable", name: "Vegetable Maggi", category: "Maggi", price: 129, dietary: "veg", availableAt: BOTH },
  { id: "mag-egg", name: "Egg Maggi", category: "Maggi", price: 149, dietary: "egg", availableAt: BOTH },
  { id: "mag-veg-cheese", name: "Veg + Cheese Maggi", category: "Maggi", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "mag-mushroom", name: "Mushroom Maggi", category: "Maggi", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "mag-paneer", name: "Paneer Maggi", category: "Maggi", price: 169, dietary: "veg", availableAt: BOTH },

  // 20. Pasta
  {
    id: "pas-creamy-white",
    name: "Creamy White Sauce Pasta",
    category: "Pasta",
    price: 209,
    description: "Broccoli, Mushroom, Corn, Bell Peppers, Olive oil",
    dietary: "veg",
    availableAt: BOTH,
  },
  {
    id: "pas-red-sauce",
    name: "Red Sauce Pasta",
    category: "Pasta",
    price: 219,
    description: "Tomato Sauce, Chilly Flakes, Veggies",
    dietary: "veg",
    availableAt: BOTH,
  },
  {
    id: "pas-pink-sauce",
    name: "Pink Sauce Pasta",
    category: "Pasta",
    price: 209,
    dietary: "veg",
    availableAt: BOTH,
  },
  {
    id: "pas-pesto",
    name: "Pesto Pasta",
    category: "Pasta",
    price: 239,
    description: "Basil, Olive oil, Garlic",
    dietary: "veg",
    availableAt: BOTH,
  },
  {
    id: "pas-aglio-olio",
    name: "Spaghetti Aglio E Olio",
    category: "Pasta",
    price: 249,
    description: "Broccoli, Bell Peppers, Olives, Carrot",
    dietary: "veg",
    availableAt: BOTH,
  },

  // 21. Burgers
  { id: "brg-veg-patty", name: "Veg Patty Burger", category: "Burgers", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "brg-aloo-tikki", name: "Aloo Tikki Burger", category: "Burgers", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "brg-corn-cheese", name: "Corn Cheese Burger", category: "Burgers", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "brg-pizza", name: "Pizza Burger", category: "Burgers", price: 179, dietary: "veg", availableAt: BOTH },
  { id: "brg-paneer", name: "Paneer Burger", category: "Burgers", price: 179, dietary: "veg", availableAt: BOTH },
  { id: "brg-egg-tawa", name: "Egg Tawa Burger", category: "Burgers", price: 189, dietary: "egg", availableAt: BOTH },

  // 22. Pizza (7")
  { id: "piz-margherita", name: "Margherita Pizza", category: "Pizza", price: 189, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-veginator", name: "Veginator Pizza", category: "Pizza", price: 229, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-neapolitan", name: "Neapolitan Pizza", category: "Pizza", price: 209, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-corn", name: "Corn Pizza", category: "Pizza", price: 179, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-veggie-delight", name: "Veggie Delight Pizza", category: "Pizza", price: 189, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-mushroom-tikka", name: "Mushroom Tikka Pizza", category: "Pizza", price: 199, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-cheese", name: "Cheese Pizza", category: "Pizza", price: 189, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-paneer", name: "Paneer Pizza", category: "Pizza", price: 199, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-veg-french", name: "Veg French Pizza", category: "Pizza", price: 209, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-paneer-kebab", name: "Paneer Kebab Pizza", category: "Pizza", price: 219, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-tandoori-paneer", name: "Tandoori Paneer Pizza", category: "Pizza", price: 229, description: '7" Pizza', dietary: "veg", availableAt: BOTH },
  { id: "piz-pasta", name: "Pasta Pizza", category: "Pizza", price: 229, description: '7" Pizza', dietary: "veg", availableAt: BOTH },

  // 23. Wraps
  { id: "wrp-veg", name: "Veg Wrap", category: "Wraps", price: 139, dietary: "veg", availableAt: BOTH },
  { id: "wrp-paneer", name: "Paneer Wrap", category: "Wraps", price: 169, dietary: "veg", availableAt: BOTH },
  { id: "wrp-paneer-kathi", name: "Paneer Kathi Roll", category: "Wraps", price: 179, dietary: "veg", availableAt: BOTH },
  { id: "wrp-tortilla-veg", name: "Tortilla Veg Wrap", category: "Wraps", price: 159, dietary: "veg", availableAt: BOTH },
  { id: "wrp-egg-spicy", name: "Egg Spicy Wrap", category: "Wraps", price: 169, dietary: "egg", availableAt: BOTH },
  { id: "wrp-mushroom-tortilla", name: "Mushroom Tortilla Wrap", category: "Wraps", price: 189, dietary: "veg", availableAt: BOTH },

  // 24. Soups
  { id: "sup-veg-mix", name: "Veg Mix Soup", category: "Soups", price: 125, dietary: "veg", availableAt: BOTH },
  { id: "sup-manchow", name: "Manchow Soup", category: "Soups", price: 125, dietary: "veg", availableAt: BOTH },
  { id: "sup-hot-sour", name: "Hot & Sour Soup", category: "Soups", price: 125, dietary: "veg", availableAt: BOTH },
  { id: "sup-sweet-corn", name: "Sweet Corn Soup", category: "Soups", price: 125, dietary: "veg", availableAt: BOTH },
  { id: "sup-veg-creamy", name: "Veg Creamy Soup", category: "Soups", price: 129, dietary: "veg", availableAt: BOTH },
  { id: "sup-cream-mushroom", name: "Cream Of Mushroom Soup", category: "Soups", price: 139, dietary: "veg", availableAt: BOTH },
];
