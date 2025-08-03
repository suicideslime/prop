import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import path from "path";
import fs from "fs";
import { createServer } from "http";

import propertyRoutes from "./modules/properties/properties.route";
import authRoutes from "./modules/auth/auth.route";
import bookingRoutes from "./modules/bookings/booking.routes";
import escrowRoutes from "./modules/escrow/escrow.routes";
import messageRoute from "./modules/messages/messages.route";
import profileRoutes from "./modules/profile/profile.route";
import paymentRoutes from "./modules/payment/payment.route";

import { catchError } from "./middleware/error.middleware";
import socketService from "./modules/socket/socket";
import { paymentController } from "./modules/payment/payment.module";

dotenv.config();

const app = express();
export const server = createServer(app);

socketService.init(server);

// const socket =
const port = process.env.PORT || 3001;

app.use(
    cors({
        origin: process.env.FRONTEND_URL || "*",
        credentials: true,
    })
);

app.use(morgan("dev"));

app.use(express.json());

const uploadsDir = path.resolve(__dirname, "../uploads");

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use("/uploads", express.static(uploadsDir));
app.use("/api/messages", messageRoute);
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/escrow", escrowRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/payment", paymentRoutes);

app.get("/health", (_req, res) => {
    res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        message: "Server is healthy.",
    });
});

app.use(catchError);

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    console.log(`Open http://localhost:${port}/health for a health check.`);
});

export default app;
