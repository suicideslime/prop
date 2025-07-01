import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import authRoutes from "./routes/auth";
import propertyRoutes from "./routes/properties";
// import bookingRoutes from './routes/bookings';
import paymentRoutes from "./routes/payments";
// import userRoutes from "./routes/user.routes";
import reviewRoutes from "./routes/reviews";
import wishlistRoutes from "./routes/wishlists";
import morgan from "morgan";
import { prisma } from "./config/prisma";
// import conversationRoutes from './routes/conversations'; // Not found, comment out
// import messageRoutes from './routes/message.routes';

dotenv.config();

const app = express();
// const prisma = new PrismaClient();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
// app.use('/api/bookings', bookingRoutes);
app.use("/api/payments", paymentRoutes);
// app.use("/api/users", userRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/wishlists", wishlistRoutes);
// app.use('/api/conversations', conversationRoutes); // Not found, comment out
// app.use('/api/messages', messageRoutes);

// Health check endpoint
app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

// Error handling middleware
// eslint-disable-next-line @typescript-eslint/no-explicit-any
app.use(
    (
        err: any,
        _req: express.Request,
        res: express.Response,
        _next: express.NextFunction
    ) => {
        console.error(err.stack);
        res.status(500).json({
            error: "Something went wrong!",
            message:
                process.env.NODE_ENV === "development"
                    ? err.message
                    : undefined,
        });
    }
);

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// Handle graceful shutdown
process.on("SIGTERM", async () => {
    console.log("SIGTERM received. Closing HTTP server and Prisma Client...");
    await prisma.$disconnect();
    process.exit(0);
});
