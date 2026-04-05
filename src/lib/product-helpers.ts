import { Product } from "@/types";
import { products } from "@/data/products";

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
