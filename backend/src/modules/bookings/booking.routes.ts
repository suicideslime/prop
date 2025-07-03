import { Router } from "express";
import { bookingController } from "./booking.module";
import { protect } from "../../middleware/auth";

const router = Router();

router
    .post("/:id", protect, bookingController.create)
    .get("/:id", protect, bookingController.getBooking);

export default router;
