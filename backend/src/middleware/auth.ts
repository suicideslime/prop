import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { AppError } from "./errorHandler";

const prisma = new PrismaClient();

// Extend Express Request type to include user
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                email: string;
                role: string;
            };
        }
    }
}

export const protect = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Get token from header
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            throw new AppError("User unauthorized", 401);
        }

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET || "your-secret-key"
        ) as any;

        // Get user from token

        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: {
                id: true,
                email: true,
                role: true,
            },
        });

        if (!user) {
            throw new AppError("User unauthorized", 401);
        }
        req.user = user as any;
        next();
        return;
    } catch (error) {
        console.error("Auth middleware error:", error);
        return res.status(401).json({ error: "Not authorized, token failed" });
    }
};

// Restrict to certain roles
export const restrictTo = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ error: "Not authorized" });
        }

        if (!roles.includes(req.user.role)) {
            return res
                .status(403)
                .json({ error: "Not authorized to perform this action" });
        }

        next();
        return;
    };
};

export { protect as authenticate };
