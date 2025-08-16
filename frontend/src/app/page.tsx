"use client"
import { HeroSection } from "@/components/ui/hero-section"
import { CategoryCarousel } from "@/components/ui/category-carousel"
import { FeaturedProperties } from "@/components/ui/featured-properties"
import Link from "next/link"
import { Search, Building2, Users, Star, Shield, MapPin, Plus, Calendar, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"
import { useEffect, useState } from "react"
import { Navigation } from "@/components/ui/navigation"
// import { Footer } from "./layout"

export default function HomePage() {
  const { isLoggedIn } = useAuth()
  const router = useRouter()

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        {/* Main Actions Section - Available to all users */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                What would you like to do?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Whether you're looking for your perfect home or want to list your property,
                Propitious housing agent got got you covered with our comprehensive platform without the need to go through middlemen.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Browse Properties Card */}
              <div className="bg-white rounded-lg shadow-lg p-8 border justify-between h-[30rem] border-gray-200 flex flex-col hover:shadow-xl transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Browse Properties</h3>
                  <p className="text-gray-600">
                    Explore thousands of properties, view detailed information, and find your perfect match.
                  </p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 text-yellow-400 mr-2" />
                    <span className="text-sm text-nowrap">Verified properties with detailed information</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-red-400 mr-2" />
                    <span>Search by location, price, and amenities</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-green-400 mr-2" />
                    <span>Easy booking and scheduling system</span>
                  </div>
                </div>
                <Link
                  href="/home/properties"
                  className="block w-full bg-blue-600 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Browse Properties
                </Link>
              </div>

              {/* Add Property Card */}
              <div className="bg-white rounded-lg shadow-lg p-8 border justify-between h-[30rem] border-gray-200 flex flex-col hover:shadow-xl transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-green-600" />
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
                  href="/home/host/properties/new"
                  className="block w-full bg-green-600 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Add Property
                </Link>
              </div>

              {/* My Dashboard Card */}
              <div className="bg-white rounded-lg shadow-lg p-8 border justify-between h-[30rem] border-gray-200 flex flex-col hover:shadow-xl transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Home className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">My Profile</h3>
                  <p className="text-gray-600">
                    view your profile and add your details for seamless operation.
                  </p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Building2 className="w-4 h-4 text-blue-400 mr-2" />
                    <span>Manage your Profile Picture</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-green-400 mr-2" />
                    <span>change password</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 text-purple-400 mr-2" />
                    <span>upload your payment details</span>
                  </div>
                </div>

                <Link
                  href="/profile"
                  className="block w-full bg-purple-600 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  Go to Profile Page
                </Link>
              </div>
            </div>

            {/* Quick Actions for Logged In Users */}
            {isLoggedIn && (
              <div className="mt-12 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link
                    href="/home/properties"
                    className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Browse Properties
                  </Link>
                  <Link
                    href="/home/host/properties/new"
                    className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Property
                  </Link>
                  <Link
                    href="/home/bookings"
                    className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    My Bookings
                  </Link>
                  <Link
                    href="/home/host/properties"
                    className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors"
                  >
                    <Building2 className="w-4 h-4 mr-2" />
                    My Properties
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="container py-12">
          <CategoryCarousel />
        </div>
        <FeaturedProperties />
      </main>
      <Footer />
    </div>
  )
}


export function Footer() {
  const sections = [
    { title: 'About', links: ['About Us', 'Careers', 'Press'] },
    { title: 'Support', links: ['Help Center', 'Safety', 'Contact Us'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
    { title: 'Social', links: ['Facebook', 'Twitter', 'Instagram'] },
  ];

  return (
    <footer className="bg-white border-t mt-3">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {sections.map((section) => (
            <FooterSection key={section.title} {...section} />
          ))}
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-400 text-center">
            © {new Date().getFullYear()} Propitious. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterSection({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">{title}</h3>
      <ul className="mt-4 space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-base text-gray-500 hover:text-gray-900">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}