import { catchAsync } from "../../lib/handlers";
import {
    bookingCreateSchema,
    bookingQuerySchema,
} from "../../schemas/booking.schema";
import { BookingService } from "./booking.service";

export class BookingController {
    constructor(private readonly bookingService: BookingService) {}

    public create = catchAsync(async (req, res, next) => {
        const booking = bookingCreateSchema.parse({
            ...req.body,
            user_id: req.user?.id,
            property_id: req.query?.id,
        });

        this.bookingService.create(booking);
        return res
            .status(201)
            .json({ success: true, message: "Booking Created successfully" });
    });

    public getBooking = catchAsync(async (req, res, next) => {
        const data = bookingQuerySchema.parse({
            user_id: req.user?.id,
            property_id: req.query?.id,
        });

          const _data = this.bookingService.getBooking(data);
          
        return res
            .status(200)
            .json({ success: true, data: _data, message: "Booking retreived" });
    });
}
