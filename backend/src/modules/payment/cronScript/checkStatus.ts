import axios from "axios";
import { prisma } from "../../../config/prisma";
import cron from "node-cron";

cron.schedule("* * * * *", async () => {
    console.log("checking pending payments ...");
    try {
        const pendingPayments = await prisma.payment.findMany({
            where: {
                status: "pending",
                payment_method: "paystack",
            },
        });
        for (const payment of pendingPayments) {
            const reference = payment.reference;
            if (!reference) {
                console.log(
                    `skipping payment with missing refernce ${payment.id}`
                );
                continue;
            }
            try {
                const verifyResponse = await axios.get(
                    `https://api.paystack.co/transaction/verify/${reference}`,
                    {
                        headers: {
                            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                        },
                    }
                );
                const paymentData = verifyResponse.data?.data;
                console.log(`Verified ${reference}:${paymentData?.status}`);
                if (paymentData?.status === "success") {
                    await prisma.payment.update({
                        where: { reference },
                        data: {
                            status: "completed",
                        },
                    });
                    console.log(`payment for ${reference} marked as completed`);
                }
                if (paymentData.status === "failed") {
                    await prisma.payment.update({
                        where: { reference },
                        data: { status: "failed" },
                    });
                    console.log(`payment ${reference} marked as failed`);
                    await prisma.booking.delete({
                        where: {
                            id: payment.booking_id,
                        },
                    });
                    console.log(`payment ${reference} failed hence deleted`);
                }
                if (paymentData?.status === "abandoned") {
                    await prisma.payment.update({
                        where: { reference },
                        data: { status: "abandoned" },
                    });
                    console.log(`⚠️ Payment ${reference} marked as abandoned`);
                    await prisma.booking.delete({
                        where: {
                            id: payment.booking_id,
                        },
                    });
                }
            } catch (err: any) {
                if (err.response) {
                    console.log(err.response.status, err.response.data);
                } else {
                    console.log(
                        `❌ Network/Other error for ${reference}:`,
                        err.message
                    );
                }
            }
        }
    } catch (err: any) {
        console.error("error checking pending payments", err.message);
    }
});
