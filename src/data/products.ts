export type CategorySlug = "tees" | "hoodies" | "jackets" | "beanies";

export type ColorOption = {
  name: string;
  hex: string;
  accent?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  colors: ColorOption[];
  sizes: string[];
  badge?: string;
  bundleEligible: boolean;
  image: string;
  blurb: string;
  fabric: string;
  details: string[];
};

export const TEES_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

export const COLORS = {
  black: { name: "Black", hex: "#15151A" },
  heather: { name: "Heather Grey", hex: "#9DA2AA" },
  royal: { name: "Royal Blue", hex: "#1D4ED8" },
  white: { name: "White", hex: "#EFEFF2" },
  charcoalGold: { name: "Charcoal & Gold", hex: "#34343E", accent: "#F59E0B" },
} satisfies Record<string, ColorOption>;

export const categories: {
  slug: CategorySlug;
  label: string;
  price: number;
  blurb: string;
}[] = [
  {
    slug: "tees",
    label: "Tees",
    price: 20,
    blurb: "Heavyweight graphics built to outlast the hype. Any two tees, $35.",
  },
  {
    slug: "hoodies",
    label: "Hoodies",
    price: 45,
    blurb: "Heavy fleece with chrome-blue embroidery. No shortcuts, no filler.",
  },
  {
    slug: "jackets",
    label: "Jackets",
    price: 85,
    blurb: "Custom embroidery and championship gold. Built for the front row.",
  },
  {
    slug: "beanies",
    label: "Beanies",
    price: 20,
    blurb: "Chrome patch cuffs in three colorways. One size fits all.",
  },
];

export const NAV_LINKS = [
  { to: "/shop", label: "Shop All" },
  { to: "/collections/tees", label: "Tees" },
  { to: "/collections/hoodies", label: "Hoodies" },
  { to: "/collections/jackets", label: "Jackets" },
  { to: "/collections/beanies", label: "Beanies" },
  { to: "/wishlist", label: "Saved" },
];

export const products: Product[] = [
  {
    id: "run-it-up",
    slug: "run-it-up-money-bag-tee",
    name: "Run It Up — Money Bag Graphic Tee",
    price: 20,
    category: "tees",
    colors: [COLORS.black],
    sizes: TEES_SIZES,
    badge: "2 for $35 eligible",
    bundleEligible: true,
    image: "/images/run-it-up-1080.webp",
    blurb: "The get-money tee. Bold chest print, heavyweight cotton, zero apologies.",
    fabric: "6.5 oz heavyweight ring-spun cotton",
    details: [
      "6.5 oz heavyweight ring-spun cotton",
      "Bold DTF chest print, wash-tested for every cycle",
      "Boxy street fit with a reinforced neckline",
      "Unisex sizing S–5XL",
    ],
  },
  {
    id: "las-vegas-1964",
    slug: "las-vegas-1964-lowrider-tee",
    name: "Las Vegas 1964 — Lowrider City Tee",
    price: 20,
    category: "tees",
    colors: [COLORS.heather, COLORS.black],
    sizes: TEES_SIZES,
    badge: "2 for $35 eligible",
    bundleEligible: true,
    image: "/images/vegas-1964-1080.webp",
    blurb: "A '64 lowrider rolling under the old strip lights. Home city pride, printed heavy.",
    fabric: "6.5 oz heavyweight ring-spun cotton",
    details: [
      "6.5 oz heavyweight cotton with a vintage wash",
      "Lowrider & casino-sign DTF chest print",
      "Relaxed fit, true to size",
      "Unisex sizing S–5XL",
    ],
  },
  {
    id: "sf-bay-area",
    slug: "sf-bay-area-city-tee",
    name: "S.F. Bay Area — City Edition Tee",
    price: 20,
    category: "tees",
    colors: [COLORS.heather, COLORS.black],
    sizes: TEES_SIZES,
    badge: "2 for $35 eligible",
    bundleEligible: true,
    image: "/images/sf-bay-1080.webp",
    blurb: "Bay Bridge skyline on the chest. West Coast in the fabric.",
    fabric: "6.5 oz heavyweight ring-spun cotton",
    details: [
      "6.5 oz heavyweight ring-spun cotton",
      "Skyline DTF print with gold star detail",
      "Boxy fit with a slightly dropped shoulder",
      "Unisex sizing S–5XL",
    ],
  },
  {
    id: "long-beach-hoodie",
    slug: "street-team-exclusive-long-beach-hoodie",
    name: "Street Team Exclusive — Long Beach Pullover Hoodie",
    price: 45,
    category: "hoodies",
    colors: [COLORS.heather],
    sizes: TEES_SIZES,
    badge: "Heavyweight",
    bundleEligible: false,
    image: "/images/long-beach-hoodie-1080.webp",
    blurb: "Long Beach on the chest in chrome-blue embroidery. Heavy fleece, built for the cold nights.",
    fabric: "12 oz heavyweight brushed fleece",
    details: [
      "12 oz heavyweight brushed-back fleece",
      "Chrome-blue embroidered script on the chest",
      "Kangaroo pocket, ribbed cuffs and hem",
      "True to size, S–5XL",
    ],
  },
  {
    id: "varsity-jacket",
    slug: "custom-embroidered-varsity-jacket",
    name: "Custom Embroidered Charcoal & Gold Varsity Jacket",
    price: 85,
    category: "jackets",
    colors: [COLORS.charcoalGold],
    sizes: TEES_SIZES,
    badge: "Custom embroidery",
    bundleEligible: false,
    image: "/images/varsity-jacket-1080.webp",
    blurb: "Charcoal wool body, gold leather sleeves, front chest patch and an 11\" back patch. The championship piece.",
    fabric: "Melton wool body with leather sleeves",
    details: [
      "Melton wool body with championship gold leather sleeves",
      "Chenille front chest patch & 11\" custom back patch",
      "Snap-front with ribbed collar, cuffs and hem",
      "Relaxed varsity fit, S–5XL",
    ],
  },
  {
    id: "chrome-beanie",
    slug: "street-team-exclusive-chrome-patch-beanie",
    name: "Street Team Exclusive — Chrome Patch Cuffed Beanie",
    price: 20,
    category: "beanies",
    colors: [COLORS.black, COLORS.heather, COLORS.royal],
    sizes: ["One Size"],
    badge: "Chrome patch",
    bundleEligible: false,
    image: "/images/beanie-1080.webp",
    blurb: "Ribbed cuff with a metallic chrome-blue embroidered patch. One size, every head.",
    fabric: "Acrylic rib knit with embroidered patch",
    details: [
      "Ribbed acrylic cuff with embroidered chrome patch",
      "Sits snug with a clean folded cuff",
      "One size fits most",
      "Black, Heather Grey & Royal Blue",
    ],
  },
];

export function productBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function productById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function productsByCategory(category: CategorySlug): Product[] {
  return products.filter((product) => product.category === category);
}

export function relatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id,
  );
  const rest = products.filter(
    (item) => item.category !== product.category && item.id !== product.id,
  );

  return [...sameCategory, ...rest].slice(0, limit);
}
