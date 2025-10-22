// src/routes/admin/users.ts
import express, { Request, Response } from "express";

import { parsePagination } from "../../utils/pagination";
import { prisma } from "../../config/prisma";
import bcrypt from "bcrypt";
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
                avatar_url:true,
                profile:true,
                properties:true,
                phone_number:true

            },
        }),
    ]);
    res.json({
        data: users,
        meta: { page, limit, total, pages: Math.ceil(total / limit) },
        error: null,
    });
};

export const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const user = await prisma.user.delete({ where: { id } });

    return res.status(200).json({ message: "User deleted" });
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const authUser = req.user!;
        const data = req.body;

        const existingUser = await prisma.user.findUnique({ where: { id } });
        if (!existingUser) {
            return res.status(404).json({ error: "User not found" });
        }

        const isAdmin = authUser.role === "ADMIN";
        const isSelf = authUser.id === id;

        if (!isAdmin && !isSelf) {
            return res.status(403).json({ error: "Forbidden" });
        }

        if (!isAdmin) {
            delete data.role;
            delete data.is_active;
            delete data.email;
        }

        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: {
                full_name: data.full_name ?? existingUser.full_name,
                avatar_url: data.avatar_url ?? existingUser.avatar_url,
                phone_number: data.phone_number ?? existingUser.phone_number,
                is_active: data.is_active ?? existingUser.is_active,
                role: data.role ?? existingUser.role,
                password: data.password ?? existingUser.password,
            },
            select: {
                id: true,
                email: true,
                full_name: true,
                avatar_url: true,
                phone_number: true,
                role: true,
                is_active: true,
                created_at: true,
                updated_at: true,
            },
        });

        return res.json(updatedUser);
    } catch (error) {
        console.error("Error updating user:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};
export default router;
