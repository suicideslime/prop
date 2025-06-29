import { Request, Response, NextFunction } from 'express';
import { ImageService } from '../services/image.service';
import { AppError } from '../utils/AppError';

export class ImageController {
  private imageService: ImageService;

  constructor() {
    this.imageService = ImageService.getInstance();
  }

  async uploadPropertyImage(req: Request, res: Response, next: NextFunction) {
    try {
      const { propertyId } = req.params;
      const file = req.file;

      if (!file) {
        throw new AppError('No image file uploaded', 400);
      }

      const processedImage = await this.imageService.uploadPropertyImage(file, propertyId);

      res.status(201).json({
        status: 'success',
        data: { image: processedImage }
      });
    } catch (error) {
      next(error);
    }
  }

  async uploadPropertyImages(req: Request, res: Response, next: NextFunction) {
    try {
      const { propertyId } = req.params;
      const files = req.files as Express.Multer.File[];

      if (!files || files.length === 0) {
        throw new AppError('No image files uploaded', 400);
      }

      const processedImages = await Promise.all(
        files.map(file => this.imageService.uploadPropertyImage(file, propertyId))
      );

      res.status(201).json({
        status: 'success',
        data: { images: processedImages }
      });
    } catch (error) {
      next(error);
    }
  }

  async uploadUserAvatar(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new AppError('Not authenticated', 401);
      }

      const file = req.file;
      if (!file) {
        throw new AppError('No image file uploaded', 400);
      }

      const processedImage = await this.imageService.uploadUserAvatar(file, userId);

      res.status(201).json({
        status: 'success',
        data: { image: processedImage }
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePropertyImage(req: Request, res: Response, next: NextFunction) {
    try {
      const { propertyId, imageId } = req.params;
      
      // Verify that the user owns the property or is an admin
      // This check should be done in a separate middleware
      
      await this.imageService.deleteImage(`properties/${propertyId}/${imageId}`);

      res.status(200).json({
        status: 'success',
        message: 'Image deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAllPropertyImages(req: Request, res: Response, next: NextFunction) {
    try {
      const { propertyId } = req.params;
      
      // Verify that the user owns the property or is an admin
      // This check should be done in a separate middleware
      
      await this.imageService.deletePropertyImages(propertyId);

      res.status(200).json({
        status: 'success',
        message: 'All property images deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }
} 