import { PropertyData } from "../../../src/components/PropertyCard";

// Mock data for properties
export const mockProperties: PropertyData[] = [
  {
    id: "1",
    title: "Modern Luxury Apartment with Ocean View",
    address: "Victoria Island, Lagos",
    location: "Victoria Island, Lagos",
    price: 450000,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 3,
    baths: 2,
    size: 150,
    favorite: false,
    rating: 4.8,
    totalReviews: 24,
    isLocationHidden: true,
    propertyType: "premium",
    description: "This luxurious apartment offers stunning ocean views, modern amenities, and a prime location in Victoria Island. Features include floor-to-ceiling windows, premium finishes, and access to building amenities.",
    accepts_installments: true,
    allows_room_sharing: false,
    lat: 6.4281,
    lng: 3.4219
  },
  {
    id: "2",
    title: "Cozy 2 Bedroom Apartment",
    address: "Lekki Phase 1, Lagos",
    location: "Lekki Phase 1, Lagos",
    price: 250000,
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 2,
    baths: 2,
    size: 90,
    favorite: true,
    rating: 4.5,
    totalReviews: 12,
    isLocationHidden: true,
    propertyType: "apartment",
    description: "A well-maintained 2 bedroom apartment in the heart of Lekki Phase 1. The property features modern fixtures, 24-hour security, and is close to shopping centers and restaurants.",
    accepts_installments: true,
    allows_room_sharing: true,
    lat: 6.4338,
    lng: 3.4811
  },
  {
    id: "3",
    title: "Spacious 4 Bedroom Duplex with Garden",
    address: "Ikoyi, Lagos",
    location: "Ikoyi, Lagos",
    price: 650000,
    images: [
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 4,
    baths: 3,
    size: 280,
    favorite: false,
    rating: 4.9,
    totalReviews: 32,
    isLocationHidden: true,
    propertyType: "house",
    description: "Elegant 4 bedroom duplex in a serene environment in Ikoyi. Features include a beautiful garden, spacious rooms, modern kitchen, and a private garage for two cars.",
    accepts_installments: false,
    allows_room_sharing: false,
    lat: 6.4543,
    lng: 3.4346
  },
  {
    id: "4",
    title: "Commercial Property on Major Road",
    address: "Ikeja GRA, Lagos",
    location: "Ikeja GRA, Lagos",
    price: 750000,
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 0,
    baths: 2,
    size: 320,
    favorite: false,
    isLocationHidden: true,
    propertyType: "commercial",
    description: "Prime commercial property located on a major road in Ikeja GRA. Ideal for businesses looking for high visibility and foot traffic. The space is flexible and can be adapted to various business needs.",
    accepts_installments: false,
    allows_room_sharing: false,
    lat: 6.5756,
    lng: 3.3526
  },
  {
    id: "5",
    title: "Modern Studio Apartment",
    address: "Maryland, Lagos",
    location: "Maryland, Lagos",
    price: 180000,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 1,
    baths: 1,
    size: 45,
    favorite: false,
    rating: 4.3,
    totalReviews: 8,
    isLocationHidden: true,
    propertyType: "apartment",
    description: "Compact and efficient studio apartment in Maryland. Perfect for young professionals or students. Features built-in storage, modern appliances, and is located close to public transportation.",
    accepts_installments: true,
    allows_room_sharing: false,
    lat: 6.5720,
    lng: 3.3692
  },
  {
    id: "6",
    title: "Luxurious 5 Bedroom Villa with Pool",
    address: "Banana Island, Lagos",
    location: "Banana Island, Lagos",
    price: 1500000,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 5,
    baths: 5,
    size: 450,
    favorite: false,
    rating: 5.0,
    totalReviews: 15,
    isLocationHidden: true,
    propertyType: "premium",
    description: "Exclusive 5 bedroom villa in the prestigious Banana Island. This property features a swimming pool, home theater, state-of-the-art kitchen, and breathtaking views of the lagoon.",
    accepts_installments: false,
    allows_room_sharing: false,
    lat: 6.4194,
    lng: 3.4169
  },
  {
    id: "7",
    title: "Prime Commercial Land",
    address: "Eko Atlantic, Lagos",
    location: "Eko Atlantic, Lagos",
    price: 2500000,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464082354059-27db6ce50048?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 0,
    baths: 0,
    size: 1000,
    favorite: false,
    isLocationHidden: true,
    propertyType: "land",
    description: "Rare opportunity to own commercial land in the developing Eko Atlantic area. This prime location is suitable for high-rise commercial buildings, hotels, or mixed-use developments.",
    accepts_installments: false,
    allows_room_sharing: false,
    lat: 6.4097,
    lng: 3.4121
  },
  {
    id: "8",
    title: "3 Bedroom Bungalow in Gated Community",
    address: "Ajah, Lagos",
    location: "Ajah, Lagos",
    price: 320000,
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 3,
    baths: 2,
    size: 120,
    favorite: true,
    rating: 4.7,
    totalReviews: 19,
    isLocationHidden: true,
    propertyType: "house",
    description: "Comfortable 3 bedroom bungalow in a secure, gated community in Ajah. The property features a spacious living area, modern kitchen, and a small garden. The community includes amenities such as a playground and security.",
    accepts_installments: true,
    allows_room_sharing: false,
    lat: 6.4698,
    lng: 3.5852
  }
];

// Featured properties (subset of the mock data)
export const featuredProperties = mockProperties.filter(property => 
  property.propertyType === "premium" || property.rating >= 4.8
);

// Get property details by ID
export const getPropertyById = (id: string): PropertyData | undefined => {
  return mockProperties.find(property => property.id === id);
};

// Mock user data
export interface UserData {
  id: string;
  name: string;
  email: string;
  isLandlord: boolean;
  savedProperties: string[];
  purchasedLocations: string[];
}

export const mockCurrentUser: UserData | null = null;
