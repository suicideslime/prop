import rateLimit from 'express-rate-limit';
import { RequestHandler } from 'express';
import { AppError } from './errorHandler';

// General rate limiter
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later',
  handler: (req, res) => {
    throw new AppError('Too many requests from this IP, please try again later', 429);
  },
}) as unknown as RequestHandler;

// Stricter rate limiter for authentication endpoints
export const authRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit each IP to 5 requests per windowMs
  message: 'Too many authentication attempts, please try again later',
  handler: (req, res) => {
    throw new AppError('Too many authentication attempts, please try again later', 429);
  },
}) as unknown as RequestHandler;

// Rate limiter for property creation
export const propertyCreateRateLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 24 hours
  max: 10, // Limit each IP to 10 property creations per day
  message: 'Too many property creations, please try again later',
  handler: (req, res) => {
    throw new AppError('Too many property creations, please try again later', 429);
  },
}) as unknown as RequestHandler; 