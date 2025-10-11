import { Request, Response } from "express";
import { prisma } from "../../config/prisma";

export async function getAdminAnalytics(req: Request, res: Response) {
    try {
        const { from, to } = req.query as any;
        const dateFilter =
            from && to
                ? {
                      gte: new Date(from),
                      lte: new Date(to),
                  }
                : undefined;

        // 1. Total Revenue (sum of successful payments)
        const revenueAgg = await prisma.payment.aggregate({
            _sum: { amount: true },
            where: {
                status: "successful",
                created_at: dateFilter,
            },
        });
        const totalRevenue = revenueAgg._sum.amount || 0;

        // 2. Net Profit (example: assume 20% commission on each booking)
        const commissionRate = 0.2;
        const netProfit = totalRevenue * commissionRate;

        // 3. Total Bookings
        const bookingCount = await prisma.booking.count({
            where: {
                status: "confirmed",
                created_at: dateFilter,
            },
        });

        // 4. Avg Occupancy (booked nights / total available nights)
        const occupancyRaw = await prisma.booking.findMany({
            where: {
                status: "confirmed",
                created_at: dateFilter,
            },
            select: { check_in: true, check_out: true },
        });

        let totalNights = 0;
        occupancyRaw.forEach((b) => {
            const nights =
                (b.check_out.getTime() - b.check_in.getTime()) /
                (1000 * 60 * 60 * 24);
            totalNights += nights;
        });

        const availabilityNights = await prisma.availability.count({
            where: { is_available: true, date: dateFilter },
        });

        const avgOccupancy =
            availabilityNights > 0
                ? (totalNights / availabilityNights) * 100
                : 0;

        // Response

        const newCustmers = await prisma.user.findMany({
            where: {
                role: { equals: "USER" },
                created_at: dateFilter,
            },
            orderBy: {
                created_at: "desc",
            },
            omit: { password: true },
        });
        return res.json({
            totalRevenue,
            netProfit,
            avgOccupancy: Number(avgOccupancy.toFixed(2)),
            totalBookings: bookingCount,
            newCustmers,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Error fetching analytics" });
    }
}
