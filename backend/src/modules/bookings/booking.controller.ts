import { catchAsync } from "../../lib/handlers";
import {
    bookingCreateSchema,
    bookingQuerySchema,
    bookingDeleteSchema,
    bookingStatusUpdate,
} from "../../schemas/booking.schema";
import { BookingService } from "./booking.service";

export class BookingController {
    constructor(private readonly bookingService: BookingService) {}

    public create = catchAsync(async (req, res, next) => {
        const booking = bookingCreateSchema.parse({
            ...req.body,
        });
        const _data = await this.bookingService.create(booking);
        console.log(_data);
        return res.status(201).json({
            success: true,
            message: "Booking Created successfully",
            data: _data,
        });
    });

    public getBooking = catchAsync(async (req, res, next) => {
        const data = bookingQuerySchema.parse({
            user_id: req.params.user_id,
        });

        if (!data) {
            throw new Error("Not authorized");
        }

        const bookings = await this.bookingService.getBooking(data);

        return res.status(200).json({
            success: true,
            data: bookings,
            message: "Booking retreived",
        });
    });

    public getAllBookings = catchAsync(async (req, res, next) => {
        const { userId } = req.query;

        // Validate that host_id is required
        if (!userId || typeof userId !== "string") {
            return res.status(400).json({
                success: false,
                message: "user_id is required in query params",
            });
        }

        // Build validation input
        const data = bookingQuerySchema.parse({
            userId,
        });

        // Call service
        const bookings = await this.bookingService.getAllBookings(data);

        return res.status(200).json({
            success: true,
            data: bookings,
            message: "Bookings retrieved Successfully",
        });
    });
    public getBookingById = catchAsync(async (req, res, next) => {
        const {id} = req.params;
        const userId =id
        console.log(userId)

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required",
            });
        }
        const data = bookingQuerySchema.parse({
            userId
        });

        const booking = await this.bookingService.getBookingById(data);

        return res.json({
            success: true,
            data: booking,
        });
    });

    public deleteBookings = catchAsync(async (req, res, next) => {
        const _data = bookingDeleteSchema.parse({
            id: req.params.id,
        });

        await this.bookingService.deleteBooking(_data);
        return res.json({
            success: true,
            message: "Delete successful",
        });
    });
    public updateStatus = catchAsync(async (req, res, next) => {
        const data = bookingStatusUpdate.parse(req.body);
        await this.bookingService.updateStatus(data);
        return res.json({
            success: true,
            message: "updated status successfully ",
        });
    });

    public bookedDate = catchAsync(async (req, res, next) => {
        const propertyId = req.params?.id as string;
        const dates = await this.bookingService.getBookedDate(propertyId);
        return res.json({
            data: dates,
            success: true,
            message: "Dates retrieved",
        });
    });
}
