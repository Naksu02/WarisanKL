import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CollectionsSection } from "@/components/collections-section"
import { BestSellersSection } from "@/components/best-sellers-section"
import { BrandStorySection } from "@/components/brand-story-section"
import { Footer } from "@/components/footer"
import { CartDrawer } from "@/components/cart-drawer"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <HeroSection />
        <CollectionsSection />
        <BestSellersSection />
        <BrandStorySection />
      </main>
      <Footer />
    </>
  )
}
