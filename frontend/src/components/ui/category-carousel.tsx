"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = [
  {
    name: "Apartments",
    description: "Modern living spaces in urban areas",
    image: "/images/categories/apartment.jpg",
    href: "/homw/properties?type=apartment",
  },
  {
    name: "Houses",
    description: "Spacious family homes with yards",
    image: "/images/categories/house.jpg",
    href: "/home/properties?type=house",
  },
  {
    name: "Villas",
    description: "Luxury properties with premium amenities",
    image: "/images/categories/villa.jpg",
    href: "/home/properties?type=villa",
  },
  {
    name: "Land",
    description: "Prime real estate for development",
    image: "/images/categories/land.jpg",
    href: "/home/properties?type=land",
  },
  {
    name: "Beachfront",
    description: "Properties with ocean views",
    image: "/images/categories/beachfront.jpg",
    href: "/home/properties?type=beachfront",
  },
  {
    name: "Mountain",
    description: "Scenic properties in elevated areas",
    image: "/images/categories/mountain.jpg",
    href: "/home/properties?type=mountain",
  },
]

export function CategoryCarousel() {
  const [startIndex, setStartIndex] = React.useState(0)
  const itemsPerPage = 4

  const nextSlide = () => {
    setStartIndex((prev) =>
      prev + itemsPerPage >= categories.length ? 0 : prev + itemsPerPage
    )
  }

  const prevSlide = () => {
    setStartIndex((prev) =>
      prev - itemsPerPage < 0
        ? Math.max(0, categories.length - itemsPerPage)
        : prev - itemsPerPage
    )
  }

  const visibleCategories = categories.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Browse by Category</h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Previous</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Next</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleCategories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className="group relative overflow-hidden rounded-lg"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundImage: `url(${category.image})` }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-lg font-semibold text-white">
                {category.name}
              </h3>
              <p className="text-sm text-white/80">
                {category.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
} 