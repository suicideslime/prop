import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import { createServer } from "http";
import rateLimit from "express-rate-limit";
import "./modules/payment/cronScript/checkStatus";
import helmet from "helmet";

import propertyRoutes from "./modules/properties/properties.route";
import authRoutes from "./modules/auth/auth.route";
import bookingRoutes from "./modules/bookings/booking.routes";
import escrowRoutes from "./modules/escrow/escrow.routes";
import messageRoute from "./modules/messages/messages.route";
import profileRoutes from "./modules/profile/profile.route";
import paymentRoutes from "./modules/payment/payment.route";

import { catchError } from "./middleware/error.middleware";
import socketService from "./modules/socket/socket";
import { protect, restrictTo } from "./middleware/auth.middleware";
import route from "./modules/admin/route/admin.route";

dotenv.config();

const app = express();
export const server = createServer(app);

socketService.init(server);

// const socket =
const port = process.env.PORT || 3001;

// Apply rate limit to all requests
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per window
    message: {
        status: 429,
        message: "Too many requests, please try again later.",
    },
    standardHeaders: true, // Return rate limit info in the RateLimit-* headers
    legacyHeaders: false, // Disable the X-RateLimit-* headers
});

app.use(limiter);
console.log("Allowed Origins:", process.env.FRONTEND_URL, process.env.ADMIN_URL);
const allowedOrigins =[
    process.env.FRONTEND_URL || "",
    process.env.ADMIN_URL || ""
]

app.use(
    cors({
        origin:allowedOrigins ,
        credentials: true,
    })
);

app.use(morgan("dev"));
app.use(helmet());

app.use(express.json());

app.use("/api/messages", messageRoute);
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/escrow", escrowRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/admin", protect, restrictTo("ADMIN"), route);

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
