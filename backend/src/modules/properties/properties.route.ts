import { Router } from "express";
import { protect } from "../../middleware/auth";
import { propertyController } from "./properties.module";
import upload from '../../middleware/multerFIleHandler';

const router = Router();

console.log('Multer upload instance in property.route:', upload);

// Create property with images
// router.post(
//     '/images',
//     protect,
//     (req: any, res: any, next: any) => {
//         console.log('Route middleware - Before multer');
//         console.log('Request headers:', req.headers);
//         next();
//     },
//     upload.fields([{ name: 'images', maxCount: 10 }]),
//     (req: any, res: any, next: any) => {
//         console.log('Route middleware - After multer');
//         console.log('req.files:', req.files);
//         console.log('req.body:', req.body);
//         next();
//     },
//     propertyController.create_img
// );

// Create property without images
router.post("/create", protect, propertyController.create);
router.get("",propertyController.getAll)
// Get all properties (public route)
router.get('/:id', propertyController.getById);


// Get property by ID (public route)
// router.get("/:id", propertyController.getById);

// Delete property (protected route)
router.delete("/:id", protect, propertyController.delete);

export default router;
