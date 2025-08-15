// // verifyAndUpdate.ts
// import axios from "axios";
// import { PrismaClient } from "@prisma/client";
// import dotenv from "dotenv";

// dotenv.config();

// const prisma = new PrismaClient();

// // Pass the transaction reference as a command-line argument
// const reference = process.argv[2];

// if (!reference) {
//   console.error("❌ Please provide a transaction reference");
//   process.exit(1);
// }

// async function verifyAndUpdatePayment(ref: string) {
//   try {
//     console.log(`🔍 Verifying payment for reference: ${ref}...`);

//     // Step 1: Verify with Paystack
//     const res = await axios.get(
//       `https://api.paystack.co/transaction/verify/${ref}`,
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, // SECRET key
//         },
//       }
//     );

//     const paymentData = res.data.data;

//     if (paymentData.status === "success") {
//       console.log("✅ Payment confirmed as success. Updating database...");

//       // Step 2: Update the database
//       await prisma.payment.update({
//         where: { reference: ref },
//         data: { status: "success" },
//       });

//       console.log("🎉 Database updated successfully!");
//     } else {
//       console.log(`⚠ Payment status is: ${paymentData.status}. No update done.`);
//     }
//   } catch (err: any) {
//     console.error("❌ Error:", err.response?.data || err.message);
//   } finally {
//     await prisma.$disconnect();
//   }
// }

// verifyAndUpdatePayment(reference);
