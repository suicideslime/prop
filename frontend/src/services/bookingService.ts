import { Booking } from "../types/booking";
import { api } from "./api";

interface CreateBookingData {
    checkIn: string;
    checkOut: string;
    guests: number;
}

export const bookingService = {
    async getUserBookings(): Promise<Booking[]> {
        const response = await api.get("/bookings");
        return response.data;
    },

    async getHostBookings(): Promise<Booking[]> {
        const response = await api.get("/bookings/host");
        return response.data;
    },

    async createBooking(
        propertyId: string,
        data: CreateBookingData
    ): Promise<Booking> {
        const response = await api.post(
            `/properties/${propertyId}/bookings`,
            data
        );
        return response.data;
    },

    async cancelBooking(bookingId: string): Promise<void> {
        await api.post(`/bookings/${bookingId}/cancel`);
    },

    async confirmBooking(bookingId: string): Promise<Booking> {
        const response = await api.post(`/bookings/${bookingId}/confirm`);
        return response.data;
    },

    async completeBooking(bookingId: string): Promise<Booking> {
        const response = await api.post(`/bookings/${bookingId}/complete`);
        return response.data;
    },

    async createReview(
        bookingId: string,
        data: { rating: number; comment: string }
    ): Promise<Booking> {
        const response = await api.post(`/bookings/${bookingId}/review`, data);
        return response.data;
    },
};
