"use client"
import { HeroSection } from "@/components/ui/hero-section"
import { CategoryCarousel } from "@/components/ui/category-carousel"
import { FeaturedProperties } from "@/components/ui/featured-properties"
import Link from "next/link"
import { Search, Building2, Users, Star, Shield, MapPin, Plus, Calendar, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"
import { useEffect, useState } from "react"

export default function HomePage() {
      const { user, isLoggedIn, loading } = useAuth()
      const router = useRouter()

      if (loading) {
            return <div className="min-h-[100dvh] flex items-center justify-center">
                  <p>Checking System Health</p>
            </div>
      }
      return (
            <div className="min-h-screen">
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
                                                we've got you covered with our comprehensive platform.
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
                                                      <h3 className="text-2xl font-bold text-gray-900 mb-2">My Dashboard</h3>
                                                      <p className="text-gray-600">
                                                            Manage your properties, bookings, and account settings all in one place.
                                                      </p>
                                                </div>

                                                <div className="space-y-3 mb-6">
                                                      <div className="flex items-center text-sm text-gray-600">
                                                            <Building2 className="w-4 h-4 text-blue-400 mr-2" />
                                                            <span>Manage your property listings</span>
                                                      </div>
                                                      <div className="flex items-center text-sm text-gray-600">
                                                            <Calendar className="w-4 h-4 text-green-400 mr-2" />
                                                            <span>Track your bookings and reservations</span>
                                                      </div>
                                                      <div className="flex items-center text-sm text-gray-600">
                                                            <Users className="w-4 h-4 text-purple-400 mr-2" />
                                                            <span>View your profile and settings</span>
                                                      </div>
                                                </div>

                                                <Link
                                                      href="/dashboard"
                                                      className="block w-full bg-purple-600 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                                                >
                                                      Go to Dashboard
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
            </div>
      )
}
