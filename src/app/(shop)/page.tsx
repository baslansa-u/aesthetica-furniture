import { HeroSection } from "@/components/home/hero-section";
import { NewArrivalsSection } from "@/components/home/new-arrivals";
import { BrandStorySection } from "@/components/home/brand-story";
import { ShopByRoomSection } from "@/components/home/shop-by-room";
import { NewsletterSection } from "@/components/home/newsletter";

export default async function HomePage() {
  return (
    <div className="pt-[60px]">
      <HeroSection />
      <NewArrivalsSection products={[]} />
      <BrandStorySection />
      <ShopByRoomSection />
      <NewsletterSection />
    </div>
  );
}
