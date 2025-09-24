// src/routes/admin/users.ts
import express from "express";

import { parsePagination } from "../../utils/pagination";
import { prisma } from "../../config/prisma";
const router = express.Router();

router.get("/dashboard/metrics", async (req, res) => {
    const from = req.query.from
        ? new Date(req.query.from as string)
        : new Date(Date.now() - 30 * 24 * 3600 * 1000);
    const to = req.query.to ? new Date(req.query.to as string) : new Date();

    const [userCount, propertyCount, bookingCount, revenue] =
        await prisma.$transaction([
            prisma.user.count(),
            prisma.property.count(),
            prisma.booking.count({
                where: { created_at: { gte: from, lte: to } },
            }),
            prisma.payment.aggregate({
                _sum: { amount: true },
                where: {
                    created_at: { gte: from, lte: to },
                    status: "completed",
                },
            }),
        ]);
    res.json({
        data: {
            users: userCount,
            properties: propertyCount,
            bookings: bookingCount,
            revenue: revenue._sum.amount || 0,
        },
        error: null,
    });
});
