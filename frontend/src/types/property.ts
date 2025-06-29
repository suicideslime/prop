export interface Location {
  city: string;
  state: string;
  country: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Host {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  joinedAt: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  type: string;
  pricePerNight: number;
  location: Location;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  amenities: string[];
  images: string[];
  host: Host;
  rating: number;
  reviews: number;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  userId: string;
  user: {
    id: string;
    name: string;
    avatar?: string;
  };
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Availability {
  id: string;
  startDate: string;
  endDate: string;
  price: number;
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  propertyId: string;
  property: Property;
  userId: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string;
  };
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface PropertyFilters {
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  minBathrooms?: number;
  amenities?: string[];
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
} 