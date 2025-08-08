import Router from "express";
const router = Router();
import { paymentController } from "./payment.module";
import { protect } from "../../middleware/auth";

router.post(
    "/initializeTransaction",
    protect,
    paymentController.initializeTransaction
);
router.post("/webhook", paymentController.handleWebHook);
router.post("/disburseFunds", protect, paymentController.disburseFunds);
router.get("/verifyResponse",paymentController.confirmPaymentStatus)
export default router;
