// services/payment/payment.service.ts
import axios from "axios";
import { prisma } from "../../config/prisma";
import { paymentCreate } from "../../schemas/payment.schema";
import {paymentUpdate} from "../../schemas/payment.schema"

export class PaymentService {
  public async create(data: paymentCreate) {
    const payload ={
      email:data.email,
      amount:data.amount*100
    }
    const response = await axios.post(`${process.env.PAYSTACK_URL_LINK}`,payload,{
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
    })
    return response.data
  }
  public async updateStatus(data:paymentUpdate){
    const {reference,status} = data
    const newStatus = status
    const payment = await prisma.payment.updateMany({
      where:{reference},
      data:{status:newStatus}
    })

    return payment 


  }
}
