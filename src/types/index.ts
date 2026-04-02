export type ScentCategory = "woody" | "floral" | "citrus" | "herbal";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ScentCategory;
  image: string;
  description: string;
  scentNotes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  featured: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type BrandValue = {
  icon: string;
  title: string;
  description: string;
};

export type BrandStoryBlock = {
  heading: string;
  text: string;
  image: string;
  imagePosition: "left" | "right";
};
