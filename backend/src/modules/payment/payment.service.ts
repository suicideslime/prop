// services/payment/payment.service.ts
import axios from "axios";
import { prisma } from "../../config/prisma";
import { paymentCreate } from "../../schemas/payment.schema";
import { paymentUpdate } from "../../schemas/payment.schema";
import { disburseFundsInput } from "./../../schemas/payment.schema";
import { checkDisbursementStatus } from "../../schemas/payment.schema";
import { CheckStatus } from "../../schemas/payment.schema";
import { AppError } from "../../middleware/errorHandler";
import { Prisma } from "@prisma/client";
import cron from "node-cron";
import { profileService } from "../profile/profile.module";
export class PaymentService {
    public async create(data: paymentCreate) {
        const { email, amount, reference, status, booking_id, payment_method } =
            data;
        if (!reference) {
            throw new Error("Payment reference is required");
        }
        const payload = {
            email,
            amount: amount * 100,
        };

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

    // 3. Return Paystack response + saved DB data

    public async updateStatus(data: paymentUpdate) {
        const { reference, status } = data;
        const newStatus = status;
        const payment = await prisma.payment.update({
            where: { reference },
            data: { status: newStatus },
        });

        return payment;
    }
    public async updateDisbursedStatus(data: checkDisbursementStatus) {
        const { reference, disbursement } = data;
        const disbursed = disbursement;
        await prisma.payment.update({
            where: { reference },
            data: {
                disbursed,
            },
        });
    }
    public async disburseFunds(data: disburseFundsInput) {
        const { reference } = data;
        if (!reference) {
            throw new Error("Reference is required for disbursement");
        }
        const payment = await prisma.payment.findUnique({
            where: { reference },
            include: {
                booking: {
                    include: {
                        user: {
                            omit: {
                                password: true,
                            },
                        },
                    },
                },
            },
        });

        if (!payment) {
            throw new AppError(
                "Payment not found for the provided reference",
                404
            );
        }
        if (payment.status !== "completed") {
            throw new AppError(
                "Payment has not been marked as complete before disbursement",
                400
            );
        }
        if (payment.disbursed) {
            throw new AppError(
                "Funds have already been disbursed for this reference id",
                400
            );
        }

        const user = payment.booking.user;
        console.log(payment);
        console.log(user);

        // here the recipient for this transaction is the host of the booking
        const bankrecipient = payment.booking.host_id;
        console.log("reciepient id ", bankrecipient);

        // here we get the recipients for the transactions whole User details
        if (!bankrecipient) {
            throw new AppError(
                "Recipient not found for the provided booking",
                404
            );
        }
        const recipientWithBank = await prisma.user.findUnique({
            where: { id: bankrecipient },
            include: {
                bank_accounts: true,
            },
            omit: {
                password: true,
            },
        });
        console.log(recipientWithBank);

        if (!recipientWithBank) {
            throw new AppError("User has not added bank details", 404);
        }
        const recipientBank = recipientWithBank?.bank_accounts as any;
        if (!recipientBank) {
            throw new AppError("no reciepient bank given", 400);
        }
        const payload1 = {
            type: "nuban",
            name: recipientBank.account_name,
            account_number: recipientBank.account_number,
            bank_code: recipientBank.bank_code, // Assuming this is actually the code
            currency: "NGN",
        };

        const recipientRes = await axios.post(
            "https://api.paystack.co/transferrecipient",
            payload1,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                    "Content-Type": "application/json",
                },
            }
        );

        const recipientCode = recipientRes.data.data.recipient_code;

        const payload2 = {
            source: "balance",
            amount: payment.amount * 100,
            recipient: recipientCode,
            reason: `Booking payment disbursement for ${payment.booking.host_id}`,
        };

        const recipientTransfer = await axios.post(
            "https://api.paystack.co/transfer",
            payload2,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                    "Content-Type": "application/json",
                },
            }
        );
        // return payment
        return recipientTransfer;
    }
    public async getStatus(data: CheckStatus) {
        const { reference } = data;
        const confirmed = await prisma.payment.findUnique({
            where: { reference },
        });
        const statusObject = {
            status: confirmed?.status,
            booking_id: confirmed?.booking_id,
        };

        return statusObject;
    }

    public async DeleteBooking(data: CheckStatus) {
        const { reference } = data;
        const bookingId = await prisma.payment.findUnique({
            where: { reference },
            select: { booking_id: true },
        });
        await prisma.booking.delete({
            where: { id: bookingId?.booking_id },
        });
    }
}
