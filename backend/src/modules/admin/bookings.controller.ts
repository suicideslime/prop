// src/routes/admin/users.ts
import express, { Request, Response } from "express";
import { prisma } from "../../config/prisma";
// PATCH /admin/bookings/:id/status
export const editBooking = async (req: Request, res: Response) => {
    const id = req.params.id;
    const { status } = req.body;
    
    // validate status in ["pending","confirmed","cancelled","completed","refunded"]
    const valid = [
        "pending",
        "confirmed",
        "cancelled",
        "completed",
        "refunded",
    ];
    if (!valid.includes(status))
        return res.status(400).json({ error: { message: "Invalid status" } });

    const booking = await prisma.booking.findUnique({
        where: { id },
        include: { payment: true },
    });
    if (!booking)
        return res
            .status(404)
            .json({ error: { message: "Booking not found" } });

    // example: changing to refunded triggers refund flows (assuming payment exists)
    if (status === "refunded") {
        if (!booking.payment)
            return res
                .status(400)
                .json({ error: { message: "No payment to refund" } });
        await prisma.$transaction(async (tx) => {
            // mark booking refunded
            await tx.booking.update({
                where: { id },
                data: { status: "refunded" },
            });
            // create or update payment refund fields
            await tx.payment.update({
                where: { id: booking!.payment!.id },
                data: {
                    status: "refunded",
                    refund_amount: booking!.payment!.amount,
                    refund_reason: req.body.reason || "admin_refund",
                },
            });
        });
        return res.json({ data: { id, status: "refunded" }, error: null });
    } else {
        const updated = await prisma.booking.update({
            where: { id },
            data: { status },
        });
        return res.json({ data: updated, error: null });
    }
};

export const getBookings = async (req: Request, res: Response) => {
    const bookings = await prisma.booking.findMany({
        include: { property: true, user: true, payment: true },
    });
    return res.json({ data: bookings, error: null });
}
export const getBookingsById = async (req:Request, res:Response) => {
  const { id } = req.params;

  try {
    const booking = await prisma.booking.findUnique({
      where:{id}
    });

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

   return  res.status(200).json({ success: true,data:booking });
  } catch (error) {
    console.error("Error fetching booking:", error);
     return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const deleteBookings = async(req:Request,res:Response)=>{
   
     const { id } = req.params as { id: string };
        const bookings = await prisma.booking.delete({ where: { id } });
    
        return res.status(200).json({ message: "Bookings deleted" });

}