import { prisma } from "../../config/prisma";
import { AppError } from "../../middleware/errorHandler";
import {
    BookingCreateDTO,
    BookingDeleteSchema,
    BookingQuerySchema,
} from "../../schemas/booking.schema";

export class BookingService {
    public async create(data: BookingCreateDTO) {
        const overlapping = await prisma.booking.findFirst({
            where: {
                title: data.title,
                property_id: data.property_id,
                OR: [
                    {
                        check_in: { lte: new Date(data.check_in) },
                        check_out: { gte: new Date(data.check_out) },
                    },
                ],
            },
        });
        if (
            overlapping &&
            ["PENDING", "CONFIRMED"].includes((overlapping as any).status)
        ) {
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
               // <- security check
            },
        });
    }
    public async deleteBooking(data:BookingDeleteSchema){
        const booking = await prisma.booking.findFirst({
            where: {
              id: data.id,
              user_id: data.user_id, // <- security check
            },
          });
     
        return await prisma.booking.delete({
          where:{
                id: data.id,
          }
        })
    }
}
