import { Prisma } from "@prisma/client";
import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "./errorHandler";

export const catchError = (
    error: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (error instanceof ZodError) {
        const formatted = error.errors.map((e) => ({
            path: e.path.join("."),
            message: e.message,
        }));

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: formatted,
        });
    }

    if (error instanceof SyntaxError) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format",
        });
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        return res.status(400).json({
            success: false,
            message: "Internal Server Error",
            error:
                process.env.NODE_ENV === "development"
                    ? error.message
                    : undefined,
        });
    }

    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message,
            error:
                process.env.NODE_ENV === "development" ? error.stack : undefined,
        });
    }
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error:
            process.env.NODE_ENV === "development" ? error.message : undefined,
    });
};
