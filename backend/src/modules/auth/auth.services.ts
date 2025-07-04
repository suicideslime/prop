import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { AppError } from "../../middleware/errorHandler";
import { LoginSchema, RegisterSchema } from "../../schemas/auth.schema";
import { date } from "zod";

export class AuthService {
    constructor(private readonly prisma: PrismaClient) {}
    async createUser(data: RegisterSchema) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: data.email },
        });
        if (existingUser) {
            throw new AppError("User already exists with this email", 400);
        }
        const hashPassword = await bcrypt.hash(data.password, 10);

        const user = await this.prisma.user.create({
            data: {
                ...data,
                password: hashPassword,
                role: data.role as any,
            },
        });
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    async login(data: LoginSchema) {
        const user = await this.prisma.user.findUnique({
            where: { email: data.email },
        });

        if (!user) {
            throw new AppError("Invalid Credentials", 400);
        }

        const validatdPassword = await bcrypt.compare(
            data.password,
            user.password
        );

        if (!validatdPassword) {
            throw new AppError("Invalid Credentials", 400);
        }
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    async me(id: string) {
        const data = await this.prisma.user.findUnique({ where: { id } });
        if (!data) {
            throw new AppError("User not found", 404);
        }
        const { password, ...userWithoutPassword } = data;
        return userWithoutPassword;
    }
}
