import { Router } from "express";
import { bookingController } from "./booking.module";
import { protect } from "../../middleware/auth";

const router = Router();

router
    .post("/:id", protect, bookingController.create)
    .put("/updateStatus", bookingController.updateStatus)
    .get("/getbooking/:id", protect, bookingController.getBooking)
    .get("", protect, bookingController.getAllBookings)
    .delete("/:id", protect, bookingController.deleteBookings)
    .get("/:id", protect, bookingController.getBookingById)
    .get("/dates/:id", bookingController.bookedDate);
export default router;
