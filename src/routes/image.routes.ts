import { Router } from 'express';
import { ImageController } from '../controllers/image.controller';
import { protect } from '../middleware/auth.middleware';
import { uploadSingle, uploadMultiple } from '../middleware/upload.middleware';

const router = Router();
const imageController = new ImageController();

// All routes require authentication
router.use(protect);

// Property image routes
router.post(
  '/properties/:propertyId/images',
  uploadMultiple,
  imageController.uploadPropertyImages.bind(imageController)
);

router.post(
  '/properties/:propertyId/image',
  uploadSingle,
  imageController.uploadPropertyImage.bind(imageController)
);

router.delete(
  '/properties/:propertyId/images/:imageId',
  imageController.deletePropertyImage.bind(imageController)
);

router.delete(
  '/properties/:propertyId/images',
  imageController.deleteAllPropertyImages.bind(imageController)
);

// User avatar routes
router.post(
  '/users/avatar',
  uploadSingle,
  imageController.uploadUserAvatar.bind(imageController)
);

export default router; 