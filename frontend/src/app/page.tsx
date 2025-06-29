import { Navigation } from "@/components/ui/navigation"
import { HeroSection } from "@/components/hero-section"
import { CategoryCarousel } from "@/components/category-carousel"
import { FeaturedProperties } from "@/components/featured-properties"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* <HeroSection /> */}
        <div className="container py-12">
          <CategoryCarousel />
        </div>
        <FeaturedProperties />
      </main>
    </div>
  )
}
