import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppError } from "../../middleware/errorHandler";
import { prisma } from "../../config/prisma";
import { catchAsync } from "../../lib/handlers";
import { loginSchema, registerSchema } from "../../schemas/auth.schema";
import { AuthService } from "./auth.services";
import  admin   from "../../config/firebase"; // your firebase-admin setup

// import { sendVerificationEmail, sendPasswordResetEmail } from '../utils/email';

// Generate JWT token
const generateToken = (userId: string): string => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET as string, {
        expiresIn: 24 * 60 * 60, // 24 hours
    });
};

export class AuthController {
    constructor(private readonly authService: AuthService) {}

    public register = catchAsync(
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const validatedData = registerSchema.parse(req.body);
                const data = await this.authService.createUser(validatedData);
                const token = generateToken(data.id);
                res.status(201).json({
                    status: "success",
                    data: {
                        user: { ...data },
                        token,
                    },
                });
            } catch (error) {
                next(error);
            }
        }
    );

    public login = catchAsync(
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                console.log(req.body);
                const validatedData = loginSchema.parse(req.body);
                // Check if user exists
                const user = await this.authService.login(validatedData);
                const token = generateToken(user.id);

                res.status(200).json({
                    status: "success",
                    data: {
                        user: {
                            id: user.id,
                            email: user.email,
                            full_name: user.full_name,
                            role: user.role,
                        },
                        token,
                    },
                });
            } catch (error) {
                next(error);
            }
        }
    );
    public googleLogin = catchAsync(
        async (req: Request, res: Response, next: NextFunction) => {
            try {
                const { idToken } = req.body;
    
                if (!idToken) {
                    return res.status(400).json({
                        status: "fail",
                        message: "No ID token provided",
                    });
                }
    
                // ✅ Verify ID token with Firebase Admin
                const decodedToken = await admin.auth().verifyIdToken(idToken);
                const { email, name, picture, uid } = decodedToken;
                if(!email){
                    throw new AppError("no email exists",404)
                }
    
                // ✅ Check if user exists in DB
                let user = await prisma.user.findUnique({ where: { email } });
    
                if (!user ) {
                    // If not, create one (no password for Google accounts)
                    user = await prisma.user.create({
                        data: {
                            email ,
                            full_name: name || "",
                            password: "",
                             avatar_url: picture || null,
                            google_uid: uid,
                            is_active: true, // you can set as verified
                        },
                    });
                }
    
                // ✅ Generate JWT (same logic as your normal login)
                const token = generateToken(user.id);
    
                res.status(200).json({
                    status: "success",
                    data: {
                        user: {
                            id: user.id,
                            email: user.email,
                            full_name: user.full_name,
                            role: user.role,
                        },
                        token,
                    },
                });
            } catch (error) {
                console.log(error)
                return res.status(400).json({message: (error as unknown as any).message})
                // next(error);
            }
        }
    );
    

    public me = catchAsync(async (req, res, n) => {
        const id = req.user?.id;

        if (!id) {
            return res.status(401).json({
                status: "fail",
                message: "Unauthorized access",
            });
        }
        const data = await this.authService.me(id);
        res.status(201).json({
            status: "success",
            data,
        });
    });
}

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

