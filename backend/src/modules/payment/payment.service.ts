// services/payment/payment.service.ts
import { prisma } from "../../config/prisma";
import { paymentCreate } from "../../schemas/payment.schema";

export class PaymentService {
  public async create(data: paymentCreate) {
    const initPayment = await prisma.payment.create({
      data
    });

    return initPayment;
  }
}
