"use client"
import { Navigation } from "@/components/ui/navigation"
import { useRouter } from "next/navigation"
import { HeroSection } from "@/components/hero-section"
import { CategoryCarousel } from "@/components/category-carousel"
import { FeaturedProperties } from "@/components/featured-properties"
import Link from "next/link"
import { Search, Building2, Users, Star, Shield, MapPin } from "lucide-react"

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
      <main>
        <HeroSection />
        
        {/* User Type Selection Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                What would you like to do?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Whether you're looking for your perfect home or want to list your property, 
                we've got you covered with our comprehensive platform.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Tenant Card */}
              <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Find Your Home</h3>
                  <p className="text-gray-600">
                    Browse thousands of properties, schedule viewings, and find your perfect match.
                  </p>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 text-yellow-400 mr-2" />
                    <span>Verified properties with detailed information</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-red-400 mr-2" />
                    <span>Search by location, price, and amenities</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 text-green-400 mr-2" />
                    <span>Direct communication with property owners</span>
                  </div>
                </div>
                
                <Link
                  href="/signup?role=tenant"
                  className="block w-full bg-blue-600 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Join as Tenant
                </Link>
              </div>
              
              {/* Host Card */}
              <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">List Your Property</h3>
                  <p className="text-gray-600">
                    Reach thousands of potential tenants and maximize your rental income.
                  </p>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Shield className="w-4 h-4 text-blue-400 mr-2" />
                    <span>Secure platform with verified tenants</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 text-yellow-400 mr-2" />
                    <span>Professional listing management tools</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 text-green-400 mr-2" />
                    <span>Direct tenant communication</span>
                  </div>
                </div>
                
                <Link
                  href="/signup?role=host"
                  className="block w-full bg-green-600 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Join as Host
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        <div className="container py-12">
          <CategoryCarousel />
        </div>
        <FeaturedProperties />
      </main>
    </div>
  )
}
