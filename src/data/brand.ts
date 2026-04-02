import { BrandStoryBlock, BrandValue } from "@/types";
import { brandImages } from "@/lib/candle-images";

export const tagline = "Light That Tells a Story";
export const subtitle =
  "Hand-poured candles crafted from natural waxes and essential oils. Each scent is a chapter — earthy, warm, unforgettable.";

export const brandStoryIntro = {
  heading: "Born From a Love of Craft",
  text: "Lumino began in a small workshop with a simple belief: light should do more than illuminate — it should transform a space. Every candle we create is hand-poured in small batches using sustainably sourced soy wax and pure essential oils, because we believe the things you bring into your home should be made with intention.",
};

export const storyBlocks: BrandStoryBlock[] = [
  {
    heading: "Where It All Began",
    text: "What started as a weekend experiment in a tiny kitchen has grown into a labor of love. Our founder spent two years perfecting scent profiles — testing hundreds of combinations to find the ones that truly move people. Each Lumino candle carries that same obsessive attention to detail.",
    image: brandImages.story1,
    imagePosition: "right",
  },
  {
    heading: "Crafted by Hand, Always",
    text: "We pour every candle by hand in our studio. No assembly lines, no shortcuts. Each wick is hand-placed, each label applied with care. This isn't just about quality control — it's about maintaining a connection between the maker and the thing being made.",
    image: brandImages.story2,
    imagePosition: "left",
  },
  {
    heading: "Scent as Storytelling",
    text: "We think of fragrance the way a writer thinks of words. Each candle has three layers — top notes that greet you, heart notes that define the character, and base notes that linger in memory. Together, they tell a story that unfolds slowly, filling your space with warmth and intention.",
    image: brandImages.story3,
    imagePosition: "right",
  },
];

export const brandValues: BrandValue[] = [
  {
    icon: "Hand",
    title: "Handcrafted",
    description:
      "Every candle is hand-poured in small batches. No factory lines — just careful, intentional craft from start to finish.",
  },
  {
    icon: "Leaf",
    title: "Sustainable",
    description:
      "We use 100% natural soy wax, cotton wicks, and recyclable packaging. Better for your home, better for the planet.",
  },
  {
    icon: "Sparkles",
    title: "Small-Batch",
    description:
      "Limited runs mean every candle gets the attention it deserves. Quality over quantity, always.",
  },
];

export const newsletterHeading = "Join the Lumino Circle";
export const newsletterSubtext =
  "Be the first to know about new scents, limited editions, and the stories behind our craft.";
