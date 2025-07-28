import { Router } from "express";
import { EscrowController } from "./escrow.controller";

const router = Router();

router.post("/set-user", EscrowController.setUser);
router.post("/login", EscrowController.login);
router.get("/extend-session", EscrowController.extendSession);

router.post("/create-transaction", EscrowController.createTransaction);
router.post("/get-all-transactions", EscrowController.getAllUserTransactions);
router.post("/get-transaction", EscrowController.getTransaction);

router.post("/create-invoice", EscrowController.createInvoice);
router.post("/confirm-payment", EscrowController.confirmPayment);
router.post("/goods-received", EscrowController.confirmGoodsReceived);

export default router;