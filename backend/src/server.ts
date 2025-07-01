// import express from 'express';
// import cors from 'cors';
// import helmet from 'helmet';
// import { config } from 'dotenv';
// import { PrismaClient } from '@prisma/client';
// import rateLimit from 'express-rate-limit';
// import { errorHandler } from './middleware/errorHandler';
// import authRoutes from './routes/auth';
// import propertyRoutes from './routes/properties';
// import bookingRoutes from './routes/bookings';
// import reviewRoutes from './routes/reviews';
// import messageRoutes from './routes/messages';
// import userRoutes from './routes/users';

// // Load environment variables
// config();

// // Initialize Express app
// const app = express();

// // Initialize Prisma client
// export const prisma = new PrismaClient();

// // Middleware
// app.use(helmet());
// app.use(cors({
//   origin: process.env.FRONTEND_URL,
//   credentials: true
// }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Rate limiting
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100 // limit each IP to 100 requests per windowMs
// });
// app.use(limiter);

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/properties', propertyRoutes);
// app.use('/api/bookings', bookingRoutes);
// app.use('/api/reviews', reviewRoutes);
// app.use('/api/messages', messageRoutes);
// app.use('/api/users', userRoutes);

// // Error handling
// app.use(errorHandler);

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

// // Handle unhandled promise rejections
// process.on('unhandledRejection', (err: Error) => {
//   console.error('Unhandled Promise Rejection:', err);
//   // Close server & exit process
//   process.exit(1);
// }); 