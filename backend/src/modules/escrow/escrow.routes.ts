import { Router } from "express";
import { EscrowController } from "./escrow.controller";
import { protect } from "../../middleware/auth";

const router = Router();

router.post("/create", protect, EscrowController.createTransaction);
router.post("/loginLink", EscrowController.generateLoginLink);
router.get("/status/:id", EscrowController.getTransactionStatus);
router.post("/release/:id", protect, EscrowController.releaseFunds);

export default router;
