// src/routes/admin/users.ts
import express, { Request, Response } from "express";

import { parsePagination } from "../../utils/pagination";
import { prisma } from "../../config/prisma";
const router = express.Router();

// GET /admin/users
export const getUsers = async (req: Request, res: Response) => {
    const { page, limit, skip } = parsePagination(req.query);
    const q = req.query.q?.toString();
    const role = req.query.role?.toString();

    const where: any = {};
    if (q) {
        where.OR = [
            { email: { contains: q, mode: "insensitive" } },
            { full_name: { contains: q, mode: "insensitive" } },
            { phone_number: { contains: q, mode: "insensitive" } },
        ];
    }
    if (role) where.role = role;

    const [total, users] = await prisma.$transaction([
        prisma.user.count({ where }),
        prisma.user.findMany({
            where,
            skip,
            take: limit,
            orderBy: { created_at: "desc" },
            select: {
                id: true,
                email: true,
                full_name: true,
                role: true,
                is_active: true,
                created_at: true,
            },
        }),
    ]);
    res.json({
        data: users,
        meta: { page, limit, total, pages: Math.ceil(total / limit) },
        error: null,
    });
};

export default router;
