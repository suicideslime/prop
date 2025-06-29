export interface User {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  role: 'user' | 'host' | 'admin';
  is_verified: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Profile {
  id: string;
  bio?: string;
  avatar_url?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Property {
  id: string;
  host_id: string;
  title: string;
  description: string;
  property_type: string;
  room_type: string;
  max_guests: number;
  bedrooms: number;
  bathrooms: number;
  price_per_night: number;
  address: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  latitude?: number;
  longitude?: number;
  is_verified: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface PropertyImage {
  id: string;
  property_id: string;
  image_url: string;
  is_primary: boolean;
  created_at: Date;
}

export interface Amenity {
  id: string;
  name: string;
  icon?: string;
  created_at: Date;
}

export interface PropertyAmenity {
  property_id: string;
  amenity_id: string;
}

export interface Booking {
  id: string;
  property_id: string;
  guest_id: string;
  check_in_date: Date;
  check_out_date: Date;
  total_price: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  created_at: Date;
  updated_at: Date;
}

export interface Review {
  id: string;
  booking_id: string;
  reviewer_id: string;
  rating: number;
  comment?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Favorite {
  user_id: string;
  property_id: string;
  created_at: Date;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  property_id: string;
  content: string;
  is_read: boolean;
  created_at: Date;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  content: string;
  is_read: boolean;
  created_at: Date;
}

// Request/Response Types
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  status: 'success' | 'fail';
  data?: {
    user: Omit<User, 'password_hash'>;
    tokens: {
      accessToken: string;
      refreshToken: string;
    };
  };
  message?: string;
}

export interface PropertyCreateRequest {
  title: string;
  description: string;
  property_type: string;
  room_type: string;
  max_guests: number;
  bedrooms: number;
  bathrooms: number;
  price_per_night: number;
  address: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  latitude?: number;
  longitude?: number;
  amenities: string[];
}

export interface BookingCreateRequest {
  property_id: string;
  check_in_date: string;
  check_out_date: string;
  guests: number;
}

export interface ReviewCreateRequest {
  booking_id: string;
  rating: number;
  comment?: string;
}

export interface MessageCreateRequest {
  receiver_id: string;
  property_id: string;
  content: string;
} 