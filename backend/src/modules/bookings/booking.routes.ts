import { Router } from "express";
import { bookingController } from "./booking.module";
import { protect } from "../../middleware/auth";

const router = Router();

router
    .post("/:id", protect, bookingController.create)
    .get("/:id", protect, bookingController.getBooking)
    .get("",protect,bookingController.getAllBookings)
    .delete("/:id",protect,bookingController.deleteBookings);
export default router;
