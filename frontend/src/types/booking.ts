import { Property } from './property';
import { User } from './user';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: User;
}

export interface Booking {
  id: string;
  property: Property;
  user: User;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
  review?: Review;
  createdAt: string;
  updatedAt: string;
} 