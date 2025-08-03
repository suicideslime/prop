import axios from "axios";
import { catchAsync } from "../../lib/handlers";
import { PaymentCreateSchema } from "../../schemas/payment.schema";
import { PaymentService } from "./payment.service"; // make sure import is correct
import { Request, Response, NextFunction } from "express";

export class PaymentController {
  constructor(private readonly paymentServices: PaymentService) {}

  public initializeTransaction = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      // 1. Validate request
      const parsed = PaymentCreateSchema.parse(req.body);
      const { email, amount, booking_id } = parsed;

      // 2. Call Paystack to initialize payment
      const response = await axios.post(
        "https://api.paystack.co/transaction/initialize",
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


      // 3. Save initial payment record in DB
      await this.paymentServices.create({
        booking_id,amount,email,status:"pending" as const ,payment_method:"paystack",reference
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
    public handleWebHook = catchAsync(async(req,res,next)=>{
     const event = req.body
     if (event.event === "charge.success"){
      const reference = event.data.reference
      const verifyResponse = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`,{
        headers:{
          Authorization:`Bearer ${process.env.PAYSTACK_SECRET_KEY}`
        }
      })
      const paymentData = verifyResponse.data.paymentData
      if (paymentData.status === "success"){
        await this.paymentServices.updateStatus({reference,
          status:'completed'})
        console.log("payment was verified and marked as completed")
      }
     } 
     res.status(200).send('webhook recieved')
  })
}
