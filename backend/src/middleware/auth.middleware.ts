import { Request, Response, NextFunction } from "express";
import jwt, { SignOptions } from "jsonwebtoken";
import { AppError } from "./errorHandler";

interface JwtPayload {
    id: string;
    email: string;
    role: string;
    type: "access" | "refresh";
    iat: number;
    exp: number;
}

export const protect = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Not authorized" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
        if (
            typeof decoded === "object" &&
            decoded !== null &&
            "id" in decoded
        ) {
            const payload = decoded as JwtPayload;
            req.user = {
                id: payload.id,
                email: payload.email,
                role: payload.role,
            };
            next();
        } else {
            return res.status(401).json({ message: "Not authorized" });
        }
    } catch (error) {
        return res.status(401).json({ message: "Not authorized" });
    }
};

export const restrictTo = (...roles: string[]) => {
    return async (req: Request, _res: Response, next: NextFunction) => {
        try {
            if (!req.user) {
                throw new AppError("Not authorized to access this route", 401);
            }

            if (!req.user?.role) {
                throw new AppError("Not authorized to access this route", 403);
            }

            if (!roles.includes(req.user.role)) {
                throw new AppError("Not authorized to access this route", 403);
            }
            next();
        } catch (error) {
            next(error);
        }
    };
};
