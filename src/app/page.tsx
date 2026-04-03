import { Hero } from "@/components/home/hero";
import { FeaturedProducts } from "@/components/home/featured-products";
import { BrandStrip } from "@/components/home/brand-strip";
import { NewsletterForm } from "@/components/home/newsletter-form";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BrandStrip />
      <NewsletterForm />
    </>
  );
}
