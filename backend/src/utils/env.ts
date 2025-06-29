import { z } from 'zod';

// Define the schema for environment variables
const envSchema = z.object({
  // Server Configuration
  PORT: z.string().transform(Number).default('3000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

  // Database Configuration
  DATABASE_URL: z.string(),

  // JWT Configuration
  JWT_SECRET: z.string(),
  JWT_REFRESH_SECRET: z.string(),
  JWT_EXPIRES_IN: z.string().default('1d'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),

  // AWS Configuration
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_REGION: z.string().default('us-east-1'),
  AWS_S3_BUCKET: z.string().default('propitious-properties'),

  // Email Configuration
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.string().transform(Number).optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  EMAIL_FROM: z.string().optional(),

  // Rate Limiting
  RATE_LIMIT_WINDOW_MS: z.string().transform(Number).default('900000'),
  RATE_LIMIT_MAX: z.string().transform(Number).default('100'),
  AUTH_RATE_LIMIT_WINDOW_MS: z.string().transform(Number).default('3600000'),
  AUTH_RATE_LIMIT_MAX: z.string().transform(Number).default('5'),

  // CORS Configuration
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
});

// Validate environment variables
const env = envSchema.parse(process.env);

// Export validated environment variables
export default env;

// Export type for environment variables
export type Env = z.infer<typeof envSchema>;

// Helper functions for environment variables
export const isDevelopment = env.NODE_ENV === 'development';
export const isProduction = env.NODE_ENV === 'production';
export const isTest = env.NODE_ENV === 'test';

// Helper function to get a required environment variable
export function getRequiredEnvVar(key: keyof Env): string | number {
  const value = env[key];
  if (typeof value === 'undefined') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

// Helper function to get an optional environment variable
export function getOptionalEnvVar(key: keyof Env, defaultValue: string | number): string | number {
  const value = env[key];
  if (typeof value === 'undefined') {
    return defaultValue;
  }
  return value;
}

// Helper function to get a boolean environment variable
export function getBooleanEnvVar(key: keyof Env, defaultValue: boolean): boolean {
  const value = env[key];
  if (typeof value === 'undefined') {
    return defaultValue;
  }
  return String(value).toLowerCase() === 'true';
}

// Helper function to get a number environment variable
export function getNumberEnvVar(key: keyof Env, defaultValue: number): number {
  const value = env[key];
  if (typeof value === 'undefined') {
    return defaultValue;
  }
  const num = Number(value);
  if (isNaN(num)) {
    return defaultValue;
  }
  return num;
} 