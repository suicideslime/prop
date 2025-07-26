"use client"

import { PropertyCard } from "@/components/ui/property-card"

// Sample property data for testing
const sampleProperties = [
  {
    id: "1",
    title: "Luxury Apartment in Victoria Island",
    description: "Beautiful 3-bedroom apartment with ocean view",
    price: 250000,
    location: "Victoria Island, Lagos",
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 1200,
    images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop"],
    amenities: ["Parking", "Pool", "Gym", "Security"],
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    title: "Modern House in Lekki",
    description: "Spacious 4-bedroom house with garden",
    price: 450000,
    location: "Lekki, Lagos",
    type: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: 1800,
    images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"],
    amenities: ["Garden", "Parking", "Security", "Furnished"],
    createdAt: "2024-01-10"
  },
  {
    id: "3",
    title: "Cozy Studio in Ikeja",
    description: "Perfect for young professionals",
    price: 120000,
    location: "Ikeja, Lagos",
    type: "Studio",
    bedrooms: 1,
    bathrooms: 1,
    area: 450,
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop"],
    amenities: ["Furnished", "Security", "WiFi"],
    createdAt: "2024-01-20"
  }
]

export default function TestLoadingPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          PropertyCard Loading Test
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Click on any property card below to see the loading spinner in action. 
          The loading state will show for 300ms before navigating to the property details page.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleProperties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            view="grid"
          />
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">List View Test</h2>
        <div className="space-y-4">
          {sampleProperties.map((property) => (
            <PropertyCard
              key={`list-${property.id}`}
              property={property}
              view="list"
            />
          ))}
        </div>
      </div>

      <div className="mt-12 p-6 bg-blue-50 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Features Demonstrated:</h3>
        <ul className="text-blue-800 space-y-1">
          <li>• Loading spinner overlay when card is clicked</li>
          <li>• 300ms delay to make loading state visible</li>
          <li>• Prevents multiple clicks while loading</li>
          <li>• Smooth hover effects and transitions</li>
          <li>• Works with both grid and list views</li>
          <li>• Responsive design</li>
        </ul>
      </div>
    </div>
  )
} 