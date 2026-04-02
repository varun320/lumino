import { Product } from "@/types";
import { candleImages } from "@/lib/candle-images";

export const products: Product[] = [
  {
    id: "1",
    slug: "ember-and-oak",
    name: "Ember & Oak",
    price: 42,
    category: "woody",
    image: candleImages["ember-and-oak"],
    description:
      "A warm, grounding blend that evokes evenings by the fireplace. Rich oak and smoky ember notes create an atmosphere of quiet sophistication, perfect for unwinding after a long day.",
    scentNotes: {
      top: ["Bergamot", "Black Pepper"],
      heart: ["Smoked Oak", "Amber"],
      base: ["Musk", "Vanilla"],
    },
    featured: true,
  },
  {
    id: "2",
    slug: "cedar-hollow",
    name: "Cedar Hollow",
    price: 38,
    category: "woody",
    image: candleImages["cedar-hollow"],
    description:
      "Inspired by walks through ancient cedar forests. This candle captures the crisp, clean scent of freshly cut cedar with an earthy undertone that grounds and centers.",
    scentNotes: {
      top: ["Pine Needle", "Eucalyptus"],
      heart: ["Cedar Wood", "Fir Balsam"],
      base: ["Sandalwood", "Earth"],
    },
    featured: false,
  },
  {
    id: "3",
    slug: "midnight-pine",
    name: "Midnight Pine",
    price: 40,
    category: "woody",
    image: candleImages["midnight-pine"],
    description:
      "The deep, resinous scent of pine forests under starlit skies. A contemplative fragrance that brings the outdoors in, with hints of frost and dark berries.",
    scentNotes: {
      top: ["Juniper Berry", "Frost"],
      heart: ["Pine Resin", "Dark Berry"],
      base: ["Vetiver", "Cedarwood"],
    },
    featured: false,
  },
  {
    id: "4",
    slug: "wild-jasmine",
    name: "Wild Jasmine",
    price: 36,
    category: "floral",
    image: candleImages["wild-jasmine"],
    description:
      "Delicate yet intoxicating, Wild Jasmine captures the essence of night-blooming flowers. A romantic scent that fills the room with soft, floral elegance.",
    scentNotes: {
      top: ["Green Leaf", "Pear"],
      heart: ["Jasmine", "Ylang Ylang"],
      base: ["White Musk", "Honey"],
    },
    featured: true,
  },
  {
    id: "5",
    slug: "peony-garden",
    name: "Peony Garden",
    price: 38,
    category: "floral",
    image: candleImages["peony-garden"],
    description:
      "A lush, garden-inspired blend of peony petals and soft rose. This candle brings the beauty of a spring garden indoors, with a fresh, dewy quality that lifts the spirit.",
    scentNotes: {
      top: ["Pink Pepper", "Lemon Zest"],
      heart: ["Peony", "Rose"],
      base: ["Soft Suede", "Amber"],
    },
    featured: false,
  },
  {
    id: "6",
    slug: "bergamot-sun",
    name: "Bergamot Sun",
    price: 34,
    category: "citrus",
    image: candleImages["bergamot-sun"],
    description:
      "Bright and uplifting, Bergamot Sun captures golden mornings and Mediterranean warmth. A vibrant citrus opening gives way to a smooth, sunny heart.",
    scentNotes: {
      top: ["Bergamot", "Lemon"],
      heart: ["Orange Blossom", "Neroli"],
      base: ["White Tea", "Light Musk"],
    },
    featured: true,
  },
  {
    id: "7",
    slug: "lemon-verbena",
    name: "Lemon Verbena",
    price: 32,
    category: "citrus",
    image: candleImages["lemon-verbena"],
    description:
      "Clean, herbaceous, and refreshing. Lemon Verbena is the perfect daytime candle — light enough to energize, complex enough to captivate.",
    scentNotes: {
      top: ["Lemon Verbena", "Grapefruit"],
      heart: ["Green Tea", "Basil"],
      base: ["Sheer Musk", "Cedar"],
    },
    featured: false,
  },
  {
    id: "8",
    slug: "sage-and-rosemary",
    name: "Sage & Rosemary",
    price: 36,
    category: "herbal",
    image: candleImages["sage-and-rosemary"],
    description:
      "An aromatic journey through herb gardens at dusk. Sage and rosemary intertwine with warm undertones, creating a candle that feels both cleansing and comforting.",
    scentNotes: {
      top: ["Rosemary", "Thyme"],
      heart: ["White Sage", "Lavender"],
      base: ["Patchouli", "Warm Wood"],
    },
    featured: true,
  },
  {
    id: "9",
    slug: "lavender-fields",
    name: "Lavender Fields",
    price: 34,
    category: "herbal",
    image: candleImages["lavender-fields"],
    description:
      "Transport yourself to the rolling lavender fields of Provence. A calming, soothing scent that promotes relaxation and peaceful evenings.",
    scentNotes: {
      top: ["French Lavender", "Chamomile"],
      heart: ["Clary Sage", "Geranium"],
      base: ["Tonka Bean", "Vanilla"],
    },
    featured: false,
  },
  {
    id: "10",
    slug: "eucalyptus-mist",
    name: "Eucalyptus Mist",
    price: 35,
    category: "herbal",
    image: candleImages["eucalyptus-mist"],
    description:
      "Cool, invigorating, and spa-like. Eucalyptus Mist clears the mind and refreshes the senses with its clean, medicinal-yet-elegant character.",
    scentNotes: {
      top: ["Eucalyptus", "Peppermint"],
      heart: ["Tea Tree", "Spearmint"],
      base: ["White Cedar", "Clean Musk"],
    },
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(
  product: Product,
  count: number = 3
): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  if (sameCategory.length >= count) {
    return sameCategory.slice(0, count);
  }
  const others = products.filter(
    (p) => p.id !== product.id && !sameCategory.includes(p)
  );
  return [...sameCategory, ...others].slice(0, count);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
