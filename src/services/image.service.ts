import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';
import { AppError } from '../utils/AppError';

export interface ImageSize {
  width: number;
  height: number;
}

export interface ProcessedImage {
  original: string;
  thumbnail: string;
  medium: string;
  large: string;
}

const STORAGE_BASE = path.join(process.cwd(), 'storage', 'images');
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const IMAGE_SIZES = {
  thumbnail: { width: 150, height: 150 },
  medium: { width: 800, height: 600 },
  large: { width: 1920, height: 1080 }
};

export class ImageService {
  private static instance: ImageService;

  private constructor() {
    // Initialize storage directories
    this.ensureStorageDirectories();
  }

  static getInstance(): ImageService {
    if (!ImageService.instance) {
      ImageService.instance = new ImageService();
    }
    return ImageService.instance;
  }

  private async ensureStorageDirectories(): Promise<void> {
    const directories = [
      path.join(STORAGE_BASE, 'properties'),
      path.join(STORAGE_BASE, 'users'),
      path.join(STORAGE_BASE, 'temp')
    ];

    for (const dir of directories) {
      try {
        await fs.access(dir);
      } catch {
        await fs.mkdir(dir, { recursive: true });
      }
    }
  }

  private async validateImage(file: Express.Multer.File): Promise<void> {
    if (!file) {
      throw new AppError('No file provided', 400);
    }

    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new AppError('Invalid file type. Only JPEG, PNG and WebP are allowed', 400);
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new AppError('File too large. Maximum size is 5MB', 400);
    }
  }

  private async processImage(
    inputPath: string,
    outputPath: string,
    size: ImageSize
  ): Promise<void> {
    await sharp(inputPath)
      .resize(size.width, size.height, {
        fit: 'cover',
        position: 'center'
      })
      .withMetadata()
      .toFile(outputPath);
  }

  async uploadPropertyImage(
    file: Express.Multer.File,
    propertyId: string
  ): Promise<ProcessedImage> {
    try {
      await this.validateImage(file);

      const imageId = uuidv4();
      const propertyDir = path.join(STORAGE_BASE, 'properties', propertyId);
      await fs.mkdir(propertyDir, { recursive: true });

      const fileExt = path.extname(file.originalname);
      const baseName = `${imageId}${fileExt}`;

      // Save original
      const originalPath = path.join(propertyDir, baseName);
      await fs.copyFile(file.path, originalPath);

      // Process different sizes
      const paths: ProcessedImage = {
        original: `/images/properties/${propertyId}/${baseName}`,
        thumbnail: '',
        medium: '',
        large: ''
      };

      for (const [size, dimensions] of Object.entries(IMAGE_SIZES)) {
        const resizedName = `${imageId}_${size}${fileExt}`;
        const resizedPath = path.join(propertyDir, resizedName);
        await this.processImage(originalPath, resizedPath, dimensions);
        paths[size as keyof Omit<ProcessedImage, 'original'>] = 
          `/images/properties/${propertyId}/${resizedName}`;
      }

      // Clean up temp file
      await fs.unlink(file.path);

      return paths;
    } catch (error) {
      throw new AppError(
        error instanceof AppError ? error.message : 'Failed to process image',
        error instanceof AppError ? error.statusCode : 500
      );
    }
  }

  async uploadUserAvatar(
    file: Express.Multer.File,
    userId: string
  ): Promise<ProcessedImage> {
    try {
      await this.validateImage(file);

      const imageId = uuidv4();
      const userDir = path.join(STORAGE_BASE, 'users', userId);
      await fs.mkdir(userDir, { recursive: true });

      const fileExt = path.extname(file.originalname);
      const baseName = `${imageId}${fileExt}`;

      // Save original
      const originalPath = path.join(userDir, baseName);
      await fs.copyFile(file.path, originalPath);

      // For avatars, we only need thumbnail and medium sizes
      const paths: ProcessedImage = {
        original: `/images/users/${userId}/${baseName}`,
        thumbnail: '',
        medium: '',
        large: ''
      };

      // Process thumbnail and medium sizes
      const sizesToProcess = ['thumbnail', 'medium'] as const;
      for (const size of sizesToProcess) {
        const resizedName = `${imageId}_${size}${fileExt}`;
        const resizedPath = path.join(userDir, resizedName);
        await this.processImage(originalPath, resizedPath, IMAGE_SIZES[size]);
        paths[size] = `/images/users/${userId}/${resizedName}`;
      }

      // Clean up temp file
      await fs.unlink(file.path);

      return paths;
    } catch (error) {
      throw new AppError(
        error instanceof AppError ? error.message : 'Failed to process image',
        error instanceof AppError ? error.statusCode : 500
      );
    }
  }

  async deleteImage(imagePath: string): Promise<void> {
    try {
      const fullPath = path.join(STORAGE_BASE, imagePath);
      await fs.unlink(fullPath);
    } catch (error) {
      throw new AppError('Failed to delete image', 500);
    }
  }

  async deletePropertyImages(propertyId: string): Promise<void> {
    try {
      const propertyDir = path.join(STORAGE_BASE, 'properties', propertyId);
      await fs.rm(propertyDir, { recursive: true, force: true });
    } catch (error) {
      throw new AppError('Failed to delete property images', 500);
    }
  }
} 