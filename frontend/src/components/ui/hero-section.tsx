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
      router.push(`/home/properties?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <div className="relative flex items-center  h-[100dvh]">
      {/* Background Image */}
      <div className="absolute inset-0  -z-10">
        <Image
          src="/images/fine-bg.jpg"
          alt="Beautiful modern home exterior with clean architecture"
          fill
          priority
          className="object-cover bg-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 from-40% to-transparent" />
      </div>

      {/* Content */}
      <div className="container pt-6 relative py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Find Your Dream Home
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-200">
            Discover the perfect property that matches your lifestyle. From cozy apartments to luxurious villas, we have it all with direct contact to the property owner.
          </p>

          {/* Conditional Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-10 max-md:flex-col max-md:gap-3  flex max-w-md gap-x-4 mx-auto"
          >
            <div className="relative flex-1">
              <Input
                type="text"
                placeholder="Search by location, property type..."
                className=" bg-white rounded-full focus:!outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" className="!p-4 rounded-full !px-5" >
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
                      href={`/home/properties?search=${encodeURIComponent(term)}`}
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
