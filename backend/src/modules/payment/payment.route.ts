import Router from "express"
const router = Router()
import { paymentController } from "./payment.module"

router.post('/initializeTransaction',paymentController.initializeTransaction)
router.post("/webhook",paymentController.handleWebHook)


export default router