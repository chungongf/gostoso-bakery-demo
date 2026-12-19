export const GALLERY_FILTERS = [
  "All",
  "Bakery & Breads",
  "Custom Cakes",
  "Savory & Sweets",
  "Café & Coffee",
] as const;

export type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryFilter, "All">;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pao-basket",
    src: "/images/pao-basket.webp",
    alt: "Stock photo of pão de queijo in a woven basket",
    caption: "Pão de queijo, warm from the oven",
    category: "Bakery & Breads",
  },
  {
    id: "bread-loaves",
    src: "/images/bread-loaves.webp",
    alt: "Stock photo of artisan bread loaves",
    caption: "Daily breads with a golden crust",
    category: "Bakery & Breads",
  },
  {
    id: "pao-oven",
    src: "/images/pao-oven.webp",
    alt: "Stock photo of cheese bread baking",
    caption: "Cheese bread baking until golden",
    category: "Bakery & Breads",
  },
  {
    id: "pao-display",
    src: "/images/pao-display.webp",
    alt: "Stock photo of pão de queijo in a serving pan",
    caption: "Cheese bread ready for the counter",
    category: "Bakery & Breads",
  },
  {
    id: "wedding-unsplash",
    src: "/images/wedding-unsplash.webp",
    alt: "Stock photo of a tiered wedding cake with roses",
    caption: "Tiered wedding cake inspiration",
    category: "Custom Cakes",
  },
  {
    id: "wedding-cake",
    src: "/images/wedding-cake.webp",
    alt: "Stock photo of a celebration cake on a dessert table",
    caption: "Celebration cake table styling",
    category: "Custom Cakes",
  },
  {
    id: "birthday-cake",
    src: "/images/birthday-cake.webp",
    alt: "Stock photo of a colorful birthday cake",
    caption: "Birthday cake color and layers",
    category: "Custom Cakes",
  },
  {
    id: "wedding-dessert",
    src: "/images/wedding-dessert.webp",
    alt: "Stock photo of a wedding dessert table with cake and sweets",
    caption: "Dessert table with cake and sweets",
    category: "Custom Cakes",
  },
  {
    id: "coxinha",
    src: "/images/coxinha.webp",
    alt: "Stock photo of Brazilian coxinhas and croquettes",
    caption: "Salgados for the savory case",
    category: "Savory & Sweets",
  },
  {
    id: "br-pastries",
    src: "/images/br-pastries.webp",
    alt: "Stock photo of Brazilian almond and custard pastries",
    caption: "Sweet pastries with almond and custard",
    category: "Savory & Sweets",
  },
  {
    id: "chocolate-cake",
    src: "/images/chocolate-cake.webp",
    alt: "Stock photo of a chocolate layer cake",
    caption: "Chocolate cake for celebrations",
    category: "Savory & Sweets",
  },
  {
    id: "cupcakes",
    src: "/images/cupcakes.webp",
    alt: "Stock photo of frosted cupcakes",
    caption: "Party sweets and cupcakes",
    category: "Savory & Sweets",
  },
  {
    id: "coffee-snacks",
    src: "/images/coffee-snacks.webp",
    alt: "Stock photo of coffee with pão de queijo",
    caption: "Coffee with cheese bread",
    category: "Café & Coffee",
  },
  {
    id: "latte-art",
    src: "/images/latte-art.webp",
    alt: "Stock photo of latte art in a ceramic cup",
    caption: "Espresso drinks from the coffee bar",
    category: "Café & Coffee",
  },
  {
    id: "london-bakery",
    src: "/images/london-bakery.webp",
    alt: "Stock photo of a café window with pastries",
    caption: "A warm café window and pastry case",
    category: "Café & Coffee",
  },
  {
    id: "bakery-counter",
    src: "/images/bakery-counter.webp",
    alt: "Stock photo of a busy bakery pastry counter",
    caption: "Bakery counter hospitality",
    category: "Café & Coffee",
  },
];
