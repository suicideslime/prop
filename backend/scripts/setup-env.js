"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const zod_1 = require("zod");
// Define the schema for environment variables
const envSchema = zod_1.z.object({
    // Server Configuration
    PORT: zod_1.z.string().default('3000'),
    NODE_ENV: zod_1.z.enum(['development', 'production', 'test']).default('development'),
    // Database Configuration
    DATABASE_URL: zod_1.z.string(),
    // JWT Configuration
    JWT_SECRET: zod_1.z.string(),
    JWT_REFRESH_SECRET: zod_1.z.string(),
    JWT_EXPIRES_IN: zod_1.z.string().default('1d'),
    JWT_REFRESH_EXPIRES_IN: zod_1.z.string().default('7d'),
    // AWS Configuration
    AWS_ACCESS_KEY_ID: zod_1.z.string().optional(),
    AWS_SECRET_ACCESS_KEY: zod_1.z.string().optional(),
    AWS_REGION: zod_1.z.string().default('us-east-1'),
    AWS_S3_BUCKET: zod_1.z.string().default('propitious-properties'),
    // Email Configuration
    SMTP_HOST: zod_1.z.string().optional(),
    SMTP_PORT: zod_1.z.string().optional(),
    SMTP_USER: zod_1.z.string().optional(),
    SMTP_PASS: zod_1.z.string().optional(),
    EMAIL_FROM: zod_1.z.string().optional(),
    // Rate Limiting
    RATE_LIMIT_WINDOW_MS: zod_1.z.string().default('900000'),
    RATE_LIMIT_MAX: zod_1.z.string().default('100'),
    AUTH_RATE_LIMIT_WINDOW_MS: zod_1.z.string().default('3600000'),
    AUTH_RATE_LIMIT_MAX: zod_1.z.string().default('5'),
    // CORS Configuration
    CORS_ORIGIN: zod_1.z.string().default('http://localhost:5173'),
});
// Function to generate a random string
function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
// Function to create .env file
function createEnvFile() {
    const envPath = path_1.default.join(__dirname, '..', '.env');
    const exampleEnvPath = path_1.default.join(__dirname, '..', '.env.example');
    // Check if .env file already exists
    if (fs_1.default.existsSync(envPath)) {
        console.log('.env file already exists. Skipping creation.');
        return;
    }
    // Create .env file with default values
    const envContent = {
        // Server Configuration
        PORT: '3000',
        NODE_ENV: 'development',
        // Database Configuration
        DATABASE_URL: 'postgresql://skpservices@localhost:5432/propitious',
        // JWT Configuration
        JWT_SECRET: generateRandomString(32),
        JWT_REFRESH_SECRET: generateRandomString(32),
        JWT_EXPIRES_IN: '1d',
        JWT_REFRESH_EXPIRES_IN: '7d',
        // AWS Configuration
        AWS_ACCESS_KEY_ID: '',
        AWS_SECRET_ACCESS_KEY: '',
        AWS_REGION: 'us-east-1',
        AWS_S3_BUCKET: 'propitious-properties',
        // Email Configuration
        SMTP_HOST: 'smtp.example.com',
        SMTP_PORT: '587',
        SMTP_USER: '',
        SMTP_PASS: '',
        EMAIL_FROM: 'noreply@propitious.com',
        // Rate Limiting
        RATE_LIMIT_WINDOW_MS: '900000',
        RATE_LIMIT_MAX: '100',
        AUTH_RATE_LIMIT_WINDOW_MS: '3600000',
        AUTH_RATE_LIMIT_MAX: '5',
        // CORS Configuration
        CORS_ORIGIN: 'http://localhost:5173',
    };
    // Validate the environment variables
    try {
        envSchema.parse(envContent);
    }
    catch (error) {
        console.error('Error validating environment variables:', error);
        process.exit(1);
    }
    // Write the .env file
    const envFileContent = Object.entries(envContent)
        .map(([key, value]) => `${key}=${value}`)
        .join('\n');
    fs_1.default.writeFileSync(envPath, envFileContent);
    console.log('.env file created successfully!');
    // Create .env.example file if it doesn't exist
    if (!fs_1.default.existsSync(exampleEnvPath)) {
        const exampleEnvContent = Object.entries(envContent)
            .map(([key, value]) => {
            // Replace sensitive values with placeholders
            if (key.includes('SECRET') || key.includes('KEY') || key.includes('PASS')) {
                return `${key}=your_${key.toLowerCase()}`;
            }
            return `${key}=${value}`;
        })
            .join('\n');
        fs_1.default.writeFileSync(exampleEnvPath, exampleEnvContent);
        console.log('.env.example file created successfully!');
    }
}
// Run the script
createEnvFile();
