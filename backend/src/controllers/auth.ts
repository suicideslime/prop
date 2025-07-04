import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppError } from "../middleware/errorHandler";
import { prisma } from "../config/prisma";
// import { sendVerificationEmail, sendPasswordResetEmail } from '../utils/email';

// Generate JWT token
const generateToken = (userId: string): string => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET as string,
        {
            expiresIn: 24 * 60 * 60, // 24 hours
        }
    );
};

// Register new user
export const register = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { email, password, full_name, role } = req.body;

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            throw new AppError("Email already registered", 400);
        }

        // Validate role
        const validRoles = ["user", "host"];
        const userRole = validRoles.includes(role) ? role : "user";

        // Hash password
        // Hash
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                full_name,
                role: userRole,
            },
        });

        // Generate verification token
        const verificationToken = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET!,
            { expiresIn: "24h" }
        );

        // Send verification email
        // await sendVerificationEmail(user.email, verificationToken);

        // Generate JWT token
        const token = generateToken(user.id);

        res.status(201).json({
            status: "success",
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    fullName: user.full_name,
                    phoneNumber: user.phone_number,
                    role: user.role,
                },
                token,
            },
        });
    } catch (error) {
        next(error);
    }
};

// Login user
export const login = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            throw new AppError("Invalid email or password", 401);
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new AppError("Invalid email or password", 401);
        }

        // Generate JWT token
        const token = generateToken(user.id);

        res.status(200).json({
            status: "success",
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    fullName: user.full_name,
                    phoneNumber: user.phone_number,
                    role: user.role,
                },
                token,
            },
        });
    } catch (error) {
        next(error);
    }
};

// Verify email
export const verifyEmail = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { token } = req.params;

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
            id: string;
        };

        // Update user
        await prisma.user.update({
            where: { id: decoded.id },
            data: { is_active: true },
        });

        res.status(200).json({
            status: "success",
            message: "Email verified successfully",
        });
    } catch (error) {
        next(error);
    }
};

// Forgot password
export const forgotPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { email } = req.body;

        // Check if user exists
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            throw new AppError("No user found with that email address", 404);
        }

        // Generate reset token
        const resetToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, {
            expiresIn: "1h",
        });

        // Send reset email
        // await sendPasswordResetEmail(user.email, resetToken);

        res.status(200).json({
            status: "success",
            message: "Password reset email sent",
        });
    } catch (error) {
        next(error);
    }
};

// Reset password
export const resetPassword = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
            id: string;
        };

        // Hash new password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Update user password
        await prisma.user.update({
            where: { id: decoded.id },
            data: { password: hashedPassword },
        });

        res.status(200).json({
            status: "success",
            message: "Password reset successful",
        });
    } catch (error) {
        next(error);
    }
};

