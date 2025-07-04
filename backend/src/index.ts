import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// import bookingRoutes from './routes/bookings';
import paymentRoutes from "./routes/payments";
// import userRoutes from "./routes/user.routes";
import reviewRoutes from "./routes/reviews";
import wishlistRoutes from "./routes/wishlists";
import morgan from "morgan";
import propertyRoutes from "./modules/properties/properties.route";
import auth from "./modules/auth/auth.route";
import bookingRoutes from "./modules/bookings/booking.routes";
import { catchError } from "./middleware/error.middleware";

// import conversationRoutes from './routes/conversations'; // Not found, comment out
// import messageRoutes from './routes/message.routes';

dotenv.config();

const app = express();
// const prisma = new PrismaClient();
const port = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", auth);
app.use("/api/properties", propertyRoutes);
app.use('/api/bookings', bookingRoutes);
// app.use("/api/payments", paymentRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/reviews", reviewRoutes);
// app.use("/api/wishlists", wishlistRoutes);
// app.use('/api/conversations', conversationRoutes); // Not found, comment out
// app.use('/api/messages', messageRoutes);

// Health check endpoint
app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
app.use(catchError);

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
