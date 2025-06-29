"use client"
import { Navigation } from "@/components/ui/navigation"
import { HeroSection } from "@/components/hero-section"
import { CategoryCarousel } from "@/components/category-carousel"
import { FeaturedProperties } from "@/components/featured-properties"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const { user, loading } = {} as any
  const { push } = useRouter()
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loader"></div>
      </div>
    )
  }

  if (user && user?.role == "host") {
    push("/host/dashboard")
    return
  }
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
