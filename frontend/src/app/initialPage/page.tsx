'use client'
import React, { useEffect } from 'react'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Search, Shield, MessageCircle, CreditCard, Star } from 'lucide-react'

export default function InitialHomePage(){
  const Router = useRouter()
  const {user} = useAuth()
  useEffect(()=>{
    
  
    if (user){
      Router.push("/")
    }
  },[user])
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Hero Section */}
      <div className="relative isolate w-full">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://ygyfhpuggsmldfrwcoxx.supabase.co/storage/v1/object/sign/hero-img/envato-labs-ai-a587d886-c0e4-4cba-ba37-69026d340ff8.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9hNWE0YjBkMS01NjliLTQxYjctYjkwZC05MTJkYzFhZTc2Y2IiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJoZXJvLWltZy9lbnZhdG8tbGFicy1haS1hNTg3ZDg4Ni1jMGU0LTRjYmEtYmEzNy02OTAyNmQzNDBmZjguanBnIiwiaWF0IjoxNzUxMjQxMDI0LCJleHAiOjE3ODI3NzcwMjR9.5NdGMEiojMKK0iz7dFwM0ewofMZtBo7aYPvTPtKTpa0"
            alt="Beautiful modern home exterior with clean architecture"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="container mx-auto py-24 sm:py-32 flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl drop-shadow-lg">
            Welcome to Propitious Home Finder Naija
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">
            Discover your perfect home in Nigeria. Effortlessly search, book, and connect with trusted hosts. Start your journey to a new home today!
          </p>
          <div className="flex gap-4 mt-10 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
                Sign Up
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-700">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="container mx-auto py-12">
        <Card className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 mb-2">About Propitious Home Finder Naija</CardTitle>
            <CardDescription className="text-base md:text-lg text-gray-600">
              Propitious Home Finder Naija is your trusted platform for discovering, booking, and managing property rentals across Nigeria. Whether you're searching for a new apartment, a vacation home, or a place to stay for business, our platform connects you with verified hosts and a wide range of properties. Enjoy a seamless experience with secure bookings, transparent pricing, and dedicated support every step of the way.
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* Feature Highlights Section */}
      <section className="container mx-auto pb-20">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Feature Highlights</h3>
        <div className="flex gap-6 overflow-x-auto pb-4 px-2 md:px-0 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent snap-x snap-mandatory">
          {/* Feature Card 1 */}
          <Card className="min-w-[260px] max-w-xs bg-white rounded-lg shadow-lg border border-gray-200 snap-center">
            <CardHeader className="flex flex-col items-center">
              <Search className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle className="text-lg font-semibold text-gray-900">Smart Search</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600 text-center">
              Quickly find properties that match your needs with advanced filters and location-based search.
            </CardContent>
          </Card>
          {/* Feature Card 2 */}
          <Card className="min-w-[260px] max-w-xs bg-white rounded-lg shadow-lg border border-gray-200 snap-center">
            <CardHeader className="flex flex-col items-center">
              <Shield className="w-10 h-10 text-green-600 mb-2" />
              <CardTitle className="text-lg font-semibold text-gray-900">Verified Listings</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600 text-center">
              All properties and hosts are verified for your safety and peace of mind.
            </CardContent>
          </Card>
          {/* Feature Card 3 */}
          <Card className="min-w-[260px] max-w-xs bg-white rounded-lg shadow-lg border border-gray-200 snap-center">
            <CardHeader className="flex flex-col items-center">
              <MessageCircle className="w-10 h-10 text-purple-600 mb-2" />
              <CardTitle className="text-lg font-semibold text-gray-900">Direct Messaging</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600 text-center">
              Chat directly with hosts to ask questions and arrange bookings with confidence.
            </CardContent>
          </Card>
          {/* Feature Card 4 */}
          <Card className="min-w-[260px] max-w-xs bg-white rounded-lg shadow-lg border border-gray-200 snap-center">
            <CardHeader className="flex flex-col items-center">
              <CreditCard className="w-10 h-10 text-pink-600 mb-2" />
              <CardTitle className="text-lg font-semibold text-gray-900">Secure Payments</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600 text-center">
              Book and pay securely through our platform with multiple payment options.
            </CardContent>
          </Card>
          {/* Feature Card 5 */}
          <Card className="min-w-[260px] max-w-xs bg-white rounded-lg shadow-lg border border-gray-200 snap-center">
            <CardHeader className="flex flex-col items-center">
              <Star className="w-10 h-10 text-yellow-500 mb-2" />
              <CardTitle className="text-lg font-semibold text-gray-900">Ratings & Reviews</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600 text-center">
              Read honest reviews and ratings from other users before making your choice.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full mt-auto pb-4 text-center text-gray-500 bg-white border-t border-gray-200">
        <div>&copy; {new Date().getFullYear()} Propitious Home Finder Naija. All rights reserved.</div>
        <div className="text-sm mt-1">Find your next home with confidence.</div>
      </footer>
    </div>
  )
}
