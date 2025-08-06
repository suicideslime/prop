"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { PropertyCard } from "@/components/ui/property-card"
import { useProperties } from "@/hooks/useProperties"
import FeaturedLoadingSkeleton from "./LoadingSkeleton/FeaturedLoadingSkeleton"
import { useAuth } from "@/hooks/useAuth"

export function FeaturedProperties() {
  const { isLoggedIn } = useAuth()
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


  return (
    <div className="container py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Featured Properties</h2>
        {
          isLoggedIn &&
          <Link
            href="/home/properties"
            className="text-sm font-medium text-primary hover:underline"
          >
            View all properties
          </Link>
        }
      </div>
      {
        loading ?
          <FeaturedLoadingSkeleton /> :
          error ? <p className="text-center text-red-500">An error occured</p> :
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  view="grid"
                  onClick={() => router.push(`/home/properties/${property.id}`)}
                />
              ))}
            </div>
      }

    </div >
  )
} 