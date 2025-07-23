import axios from 'axios';
import { Property, PropertyFilters, Booking, Availability } from '../types/property';
import { api } from './api';

const API_URL = 'http:localhost:3002/api' ;

export const propertyService = {
  async getAllProperties(filters?: PropertyFilters): Promise<Property[]> {
    const response = await axios.get(`${API_URL}/properties`, { params: filters });
    return response.data;
  },

  async getPropertyById(id: string): Promise<Property> {
    const response = await axios.get(`${API_URL}/v1/Property/get-property?id=<string>`);
    return response.data;
  },
 
  async createProperty(data: any): Promise<Property> {
    const response = await axios.post(`${API_URL}/v1/Property/create-property`, data);
    console.log( "data" ,response)
    return response.data;
  },

  async updateProperty(id: string, data: Partial<Property>): Promise<Property> {
    const response = await axios.patch(`${API_URL}/properties/${id}`, data);
    return response.data;
  },

  async deleteProperty(id: string): Promise<void> {
    await axios.delete(`${API_URL}/properties/${id}`);
  },

  async uploadPropertyImages(id: string, images: File[]): Promise<string[]> {
    const formData = new FormData();
    images.forEach(image => {
      formData.append('images', image);
    });
    const response = await axios.post(`${API_URL}/api/properties/images`, formData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        // Don't set Content-Type - let the browser set it automatically for FormData
      },
    });
    return response.data;
  },

  async createBooking(propertyId: string, data: {
    checkIn: string;
    checkOut: string;
    guests: number;
  }): Promise<Booking> {
    const response = await axios.post(`${API_URL}/properties/${propertyId}/bookings`, data);
    return response.data;
  },

  async getBookings(status?: Booking['status']): Promise<Booking[]> {
    const response = await axios.get(`${API_URL}/bookings`, { params: { status } });
    return response.data;
  },

  async cancelBooking(id: string): Promise<void> {
    await axios.post(`${API_URL}/bookings/${id}/cancel`);
  },

  async addReview(propertyId: string, data: {
    rating: number;
    comment: string;
  }): Promise<void> {
    await axios.post(`${API_URL}/properties/${propertyId}/reviews`, data);
  },

  async updateAvailability(propertyId: string, data: {
    startDate: string;
    endDate: string;
    price: number;
    isAvailable: boolean;
  }): Promise<void> {
    await axios.post(`${API_URL}/properties/${propertyId}/availability`, data);
  },

  async searchProperties(filters: {
    location?: string;
    type?: string;
    minPrice?: number;
    maxPrice?: number;
    guests?: number;
  }): Promise<Property[]> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await api.get(`/properties/search?${params.toString()}`);
    return response.data;
  },

  async getPropertyAvailability(propertyId: string): Promise<Availability[]> {
    const response = await api.get(`/properties/${propertyId}/availability`);
    return response.data;
  },
}; 