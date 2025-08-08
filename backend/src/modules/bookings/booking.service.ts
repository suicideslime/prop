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
            include:{
                property:true
            }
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
      
        return { success: true, message: "Booking deleted successfully" }
    }

    public async getBookingById(data: BookingQuerySchema) {
        const { id } = data;
    
        try {
          const booking = await prisma.booking.findUnique({
            where: { id },
            include: {
              property: true,
              user: true,
            },
          });
    
          if (!booking) {
            throw new Error('Booking not found');
          }
    
          return booking;
        } catch (error) {
          console.error('Error fetching booking by ID:', error);
          throw new Error('Failed to fetch booking');
        }
      }
      public async updateStatus(data:any){
        const {booking_id,status} = data
        try{
            await prisma.booking.update({
                where:{id:booking_id},
                data:{
                    status:status
                }
            })
        }catch{

        }
      }
}
