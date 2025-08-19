import axios from "axios";
import { catchAsync } from "../../lib/handlers";
import { PaymentCreateSchema } from "../../schemas/payment.schema";
import { PaymentService } from "./payment.service"; // make sure import is correct
import cron from "node-cron"
import { Request, Response, NextFunction } from "express";
import { AppError } from "../../middleware/errorHandler";

export class PaymentController {
  constructor(private readonly paymentServices: PaymentService) {}

  public initializeTransaction = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      // 1. Validate request
      const parsed = PaymentCreateSchema.parse(req.body);
      const { email, amount, booking_id, disbursed } = parsed;

      // 2. Call Paystack to initialize payment
      const response = await axios.post(
        `${process.env.PAYSTACK_URL_LINK}`,
        {
          email,
          amount: amount * 100, // Paystack expects amount in kobo
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const { authorization_url, reference } = response.data.data;
      // 3. Create a reference for the payment
      if (!reference) {
        return res.status(404).json({
          message: "Failed to obtain payment reference",
        });
      }
      // 3. Save initial payment record in DB
      await this.paymentServices.create({
        email,
        amount,
        reference,
        booking_id,
        status: "pending",
        payment_method: "paystack",
        disbursed,
      });

      // 4. Return link to frontend
      return res.status(200).json({
        message: "Transaction initialized",
        data: {
          authorization_url,
          reference,
        },
      });
    }
  );
  public handleWebHook = catchAsync(
    async (req: Request, res: Response) => {
      const crypto = require("crypto");
      const secret = process.env.PAYSTACK_SECRET_KEY!;
  
      // ✅ Verify signature
      const hash = crypto
        .createHmac("sha512", secret)
        .update(JSON.stringify(req.body))
        .digest("hex");
  
      if (hash !== req.headers["x-paystack-signature"]) {
        return res.status(401).send("Invalid signature");
      }
  
      const event = req.body;
      console.log("📩 Received webhook event:", event.event);
  
      // ✅ Respond immediately
      res.sendStatus(200);
  
      // Process async
      process.nextTick(async () => {
        const reference = event.data.reference;
  
        // Verify with Paystack
        const verifyResponse = await axios.get(
          `https://api.paystack.co/transaction/verify/${reference}`,
          {
            headers: {
              Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            },
          }
        );
  
        const paymentData = verifyResponse.data?.data;
  
        if (event.event === "charge.failed" && paymentData.status === "failed") {
          await this.paymentServices.updateStatus({ reference, status: "failed" });
          await this.paymentServices.DeleteBooking({ reference });
          console.log("❌ Payment failed, booking deleted");
        }
  
        if (event.event === "charge.success" && paymentData.status === "success") {
          await this.paymentServices.updateStatus({ reference, status: "completed" });
          console.log("✅ Payment successful, marked completed");
        }
  
        if (event.event === "charge.abandoned" && paymentData.status === "abandoned") {
          await this.paymentServices.updateStatus({ reference, status: "abandoned" });
          console.log("⚠️ Payment abandoned, marked abandoned");
        }
        if (event.event === "transfer.success" && event.data.status === "success") {
          const reference = event.data.reference;
        
          await this.paymentServices.updateDisbursedStatus({
            reference,
            disbursement:true
            // ema
          });
        
          console.log("✅ Transfer successful, funds disbursed");
        }
      });
    }
  );
  
  public disburseFunds = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { reference } = req.body;
      if (!reference) {
        return res
          .status(400)
          .json({ message: "Reference is required for disbursement" });
      }
      try {
        const payment = await this.paymentServices.disburseFunds({ reference });
        return res.status(200).json({
          message: "Funds disbursed successfully",
          data: payment,
        });
      } catch (error) {
        console.error("Error disbursing funds:", error);
        return res.status(500).json({
          message: "Failed to disburse funds",
        });
      }
    }
  );
  public confirmPaymentStatus = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { reference } = req.query;
      console.log(reference);
      if (!reference || typeof reference !== "string") {
        throw new AppError("no reference was given", 400);
      }
      const statusObject = await this.paymentServices.getStatus({ reference });
      if (statusObject) {
        return res.status(200).json({
          message: "successfully verified payment",
          statusObject,
        });
      }
      return res.status(400).json({ message: "Failed to verify payment" });
    }
  );
}
