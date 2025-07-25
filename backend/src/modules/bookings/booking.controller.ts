import { catchAsync } from "../../lib/handlers";
import {
    bookingCreateSchema,
    bookingQuerySchema,
    bookingDeleteSchema
} from "../../schemas/booking.schema";
import { BookingService } from "./booking.service";
import { randomBytes } from 'crypto';



export class BookingController {
    constructor(private readonly bookingService: BookingService) {}

    public create = catchAsync(async (req, res, next) => {
      const bookingId = "booking"+randomBytes(8).toString("hex")
        const booking = bookingCreateSchema.parse({
            ...req.body,
            bookingId
        });
        const _data = await this.bookingService.create(booking);
        console.log(_data)
        return res
            .status(201)
            .json({ success: true, message: "Booking Created successfully" });
    });

    public getBooking = catchAsync(async (req, res, next) => {
        const data =  bookingQuerySchema.parse({
            user_id: req.body.user_id,
           
        });

          const bookings = await this.bookingService.getBooking(data);
          
        return res
            .status(200)
            .json({ success: true, data: bookings, message: "Booking retreived" });
    });

    public getAllBookings = catchAsync(async (req, res, next) => {
        const {  user_id } = req.query;
      
        // Validate that host_id is required
        if (!user_id || typeof user_id !== 'string') {
          return res.status(400).json({
            success: false,
            message: "user_id is required in query params"
          });
        }
      
        // Build validation input
        const data = bookingQuerySchema.parse({
          user_id
        });
      
        // Call service
        const bookings = await this.bookingService.getAllBookings(data);
      
        return res.status(200).json({
          success: true,
          data: bookings,
          message: "Bookings retrieved Successfully"
        });
      })

    public deleteBookings = catchAsync(async(req,res,next)=>{
      console.log(req.params.id)
          const _data = bookingDeleteSchema.parse({
                  id: req.params.id,
                  user_id:req.user?.id

              });
      
              await this.bookingService.deleteBooking(_data);
      
              return res.json({
                  success: true,
                  message: "Delete successful",
              });
    })  
      
}
   
