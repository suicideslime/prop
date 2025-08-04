// services/payment/payment.service.ts
import axios from "axios";
import { prisma } from "../../config/prisma";
import { paymentCreate } from "../../schemas/payment.schema";
import {paymentUpdate} from "../../schemas/payment.schema"
import { disburseFundsInput } from './../../schemas/payment.schema';

export class PaymentService {
  public async create(data: paymentCreate) {
    const {email,amount,reference,status,booking_id,payment_method} = data
    if (!reference) {
      throw new Error("Payment reference is required");
    }
    const payload ={
      email,
      amount:amount*100
    }
   
   const savedPayments = await prisma.payment.create({
      data: {
        email,
        amount,
        booking_id,
        reference,
        payment_method,
        status,
              },
    });
    return savedPayments;
  }

  // 2. Save to database
 

  // 3. Return Paytack response + saved DB data
  
  public async updateStatus(data:paymentUpdate){
    const {reference,status} = data
    const newStatus = status
    const payment = await prisma.payment.update({
      where:{reference},
      data:{status:newStatus}
    })

    return payment 


  }
  public async disburseFunds(data:disburseFundsInput) {
    const { reference } = data;
    if(!reference) {
      throw new Error("Reference is required for disbursement");
    }
    const payment = await prisma.payment.findUnique({ 
      where: { reference },
      include:{
        booking:{
          include:{user:true}
        }
      }
  })
  if(!payment) {
    throw new Error("Payment not found");
  }
  if(payment.status !== "completed") {
    throw new Error("Payment has not been marked as complete before disbursement");
  }
  if(payment.disbursed){
    throw new Error("Funds have already been disbursed for this reference id");
  }

  
}



}
