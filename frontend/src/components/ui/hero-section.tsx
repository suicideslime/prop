"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/hooks/useAuth"

export function HeroSection() {
  const { user } = useAuth()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      router.push("/login")
      return
    }

    if (searchQuery.trim()) {
      router.push(`/properties?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <div className="relative isolate">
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

      {/* Content */}
      <div className="container relative py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Find Your Dream Home
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Discover the perfect property that matches your lifestyle. From cozy apartments to luxurious villas, we have it all.
          </p>

          {/* Conditional Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-10 flex max-w-md gap-x-4 mx-auto"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by location, property type..."
                className="pl-10 bg-white/90 backdrop-blur"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit">
              {user ? "Search" : "Login to Search"}
            </Button>
          </form>

          {/* Popular Searches (Only for logged-in users) */}
          {user && (
            <div className="mt-8">
              <p className="text-sm text-gray-300">Popular:</p>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {["Lagos", "Abuja", "Port Harcourt", "Apartments", "Houses"].map(
                  (term) => (
                    <Link
                      key={term}
                      href={`/properties?search=${encodeURIComponent(term)}`}
                      className="rounded-full bg-white/10 px-3 py-1 text-sm text-white hover:bg-white/20"
                    >
                      {term}
                    </Link>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
