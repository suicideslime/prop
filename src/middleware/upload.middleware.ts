// import multer from 'multer';
// import path from 'path';
// import { v4 as uuidv4 } from 'uuid';
// import { Request } from 'express';
// import { AppError } from '../utils/AppError';

// const TEMP_DIR = path.join(process.cwd(), 'storage', 'images', 'temp');

// // Configure multer storage
// const storage = multer.diskStorage({
//   destination: (_req: Request, _file: Express.Multer.File, cb) => {
//     cb(null, TEMP_DIR);
//   },
//   filename: (_req: Request, file: Express.Multer.File, cb) => {
//     const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
//     cb(null, uniqueName);
//   }
// });

// // File filter function
// const fileFilter = (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
//   const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
  
//   if (allowedMimes.includes(file.mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new AppError('Invalid file type. Only JPEG, PNG and WebP are allowed', 400));
//   }
// };

// // Create multer instance
// const upload = multer({
//   storage,
//   fileFilter,
//   limits: {
//     fileSize: 5 * 1024 * 1024 // 5MB
//   }
// });

// // Export middleware functions
// export const uploadSingle = upload.single('image');
// export const uploadMultiple = upload.array('images', 10); // Max 10 images 