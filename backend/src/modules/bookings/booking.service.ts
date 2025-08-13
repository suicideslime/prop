import { prisma } from "../../config/prisma";
import { AppError } from "../../middleware/errorHandler";
import {
    BookingCreateDTO,
    BookingDeleteSchema,
    BookingQuerySchema,
    BookingStatusSchema,
} from "../../schemas/booking.schema";

export class BookingService {
    public async create(data: BookingCreateDTO) {
        console.log(data);
        const overlapping = await prisma.booking.findFirst({
            where: {
                property_id: data.property_id,
                title: data.title,
                status: { in: ["pending", "confirmed"] },
                check_in: { lt: new Date(data.check_out) },
                check_out: { gt: new Date(data.check_in) },
            },
        });

        if (overlapping) {
            throw new AppError(
                "Property is already booked for these dates",
                400
            );
        }
        const _data = await prisma.booking.create({
            data,
        });
        return _data;
    }

    public async getBooking(data: BookingQuerySchema) {
        return await prisma.booking.findMany({
            where: {
                ...data,
            },
        });
    }
    public async getAllBookings(data: BookingQuerySchema) {
        return await prisma.booking.findMany({
            where: {
                ...data,
            },
            include: {
                property: true,
            },
        });
    }
    public async deleteBooking(data: BookingDeleteSchema) {
        const booking = await prisma.booking.findUnique({
            where: { id: data.id },
        });

        if (!booking) {
            throw new AppError("Booking not found", 404);
        }

        await prisma.booking.delete({
            where: { id: data.id },
        });

        return { success: true, message: "Booking deleted successfully" };
    }

    public async getBookingById(data: BookingQuerySchema) {
        const { userId } = data;
        const user_id = userId

        try {
            const booking = await prisma.booking.findMany({
                where: {user_id },
                include: {
                    property: true,
                    user: true,
                },
            });

            if (!booking) {
                throw new Error("Booking not found");
            }

            return booking;
        } catch (error) {
            console.error("Error fetching booking by ID:", error);
            throw new Error("Failed to fetch booking");
        }
    }
    public async updateStatus(data: BookingStatusSchema) {
        const { booking_id, status } = data;
        try {
            await prisma.booking.update({
                where: { id: booking_id },
                data: {
                    status: status,
                },
            });
        } catch {}
    }
    public getBookedDate = async (propertyId: string) => {
        return await prisma.booking.findMany({
            where: {
                property_id: propertyId,
            },
            select: { check_in: true, check_out: true },
        });
    };
}
