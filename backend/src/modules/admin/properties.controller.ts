// src/routes/admin/users.ts
import express, { Request, Response } from "express";

import { parsePagination } from "../../utils/pagination";
import { prisma } from "../../config/prisma";
const router = express.Router();

export const properties = async (req: Request, res: Response) => {
    const { page, limit, skip } = parsePagination(req.query);
    const q = req.query.q?.toString();
    const minPrice = parseFloat((req.query.min_price as string) || "0");
    const maxPrice = parseFloat((req.query.max_price as string) || "1e12");
    const location = req.query.location?.toString();

    const where: any = { price_per_night: { gte: minPrice, lte: maxPrice } };
    if (q)
        where.OR = [
            { title: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
        ];
    if (location) where.location = { contains: location, mode: "insensitive" };

    const [total, properties] = await prisma.$transaction([
        prisma.property.count({ where }),
        prisma.property.findMany({
            where,
            skip,
            take: limit,
            orderBy: { created_at: "desc" },
            include: {
                host: { select: { id: true, email: true, full_name: true } },
            },
        }),
    ]);

    res.json({
        data: properties,
        meta: { page, limit, total, pages: Math.ceil(total / limit) },
        error: null,
    });
};
