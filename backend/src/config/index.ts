import dotenv from 'dotenv';
import { z } from 'zod';

// Load environment variables
dotenv.config();

// Define configuration schema
const configSchema = z.object({
  // Server
  port: z.string().transform(Number).default('3000'),
  nodeEnv: z.enum(['development', 'production', 'test']).default('development'),

  // Database
  databaseUrl: z.string(),

  // JWT
  jwtSecret: z.string(),
  jwtRefreshSecret: z.string(),
  jwtExpiresIn: z.string().default('1d'),
  jwtRefreshExpiresIn: z.string().default('7d'),

  // AWS
  awsAccessKeyId: z.string().optional(),
  awsSecretAccessKey: z.string().optional(),
  awsRegion: z.string().default('us-east-1'),
  awsS3Bucket: z.string().default('propitious-properties'),

  // Email
  smtpHost: z.string().optional(),
  smtpPort: z.string().transform(Number).optional(),
  smtpUser: z.string().optional(),
  smtpPass: z.string().optional(),
  emailFrom: z.string().optional(),

  // Rate Limiting
  rateLimitWindowMs: z.string().transform(Number).default('900000'),
  rateLimitMax: z.string().transform(Number).default('100'),
  authRateLimitWindowMs: z.string().transform(Number).default('3600000'),
  authRateLimitMax: z.string().transform(Number).default('5'),

  // CORS
  corsOrigin: z.string().default('http://localhost:5173'),
});

// Create configuration object
const config = {
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID,
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  awsRegion: process.env.AWS_REGION,
  awsS3Bucket: process.env.AWS_S3_BUCKET,
  smtpHost: process.env.SMTP_HOST,
  smtpPort: process.env.SMTP_PORT,
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS,
  emailFrom: process.env.EMAIL_FROM,
  rateLimitWindowMs: process.env.RATE_LIMIT_WINDOW_MS,
  rateLimitMax: process.env.RATE_LIMIT_MAX,
  authRateLimitWindowMs: process.env.AUTH_RATE_LIMIT_WINDOW_MS,
  authRateLimitMax: process.env.AUTH_RATE_LIMIT_MAX,
  corsOrigin: process.env.CORS_ORIGIN,
};

// Validate and export configuration
export const validatedConfig = configSchema.parse(config);

// Export type for configuration
export type Config = z.infer<typeof configSchema>; 