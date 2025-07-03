"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { PropertyCard } from "@/components/ui/property-card"
import { useProperties } from "@/hooks/useProperties"

export function FeaturedProperties() {
  const router = useRouter()
  const { properties, loading, error } = useProperties({
    search: "",
    type: "",
    minPrice: 0,
    maxPrice: 1000000,
    amenities: [],
    sort: "date_desc",
  })

  const featuredProperties = properties?.slice(0, 4) || []

  if (loading) {
    return (
      <div className="container py-12">
        <div className="flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <p className="text-red-500">Failed to load featured properties</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Featured Properties</h2>
        <Link
          href="/properties"
          className="text-sm font-medium text-primary hover:underline"
        >
          View all properties
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProperties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            view="grid"
            onClick={() => router.push(`/properties/${property.id}`)}
          />
        ))}
      </div>
    </div>
  )
} 