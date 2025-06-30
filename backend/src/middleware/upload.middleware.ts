// import multer from 'multer';
// import { Request } from 'express';
// import { AppError } from './errorHandler';
// import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
// import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// // Configure multer for memory storage
// const storage = multer.memoryStorage();

// // File filter to only allow images
// const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
//   if (file.mimetype.startsWith('image/')) {
//     cb(null, true);
//   } else {
//     cb(new AppError('Only image files are allowed', 400));
//   }
// };

// // Configure multer upload
// export const upload = multer({
//   storage,
//   fileFilter,
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5MB limit
//   },
// });

// // Configure S3 client
// const s3Client = new S3Client({
//   region: process.env.AWS_REGION || 'us-east-1',
//   credentials: {
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
//     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
//   },
// });

// // Function to upload file to S3
// export const uploadToS3 = async (file: Express.Multer.File, key: string): Promise<string> => {
//   try {
//     const command = new PutObjectCommand({
//       Bucket: process.env.AWS_S3_BUCKET || '',
//       Key: key,
//       Body: file.buffer,
//       ContentType: file.mimetype,
//     });

//     await s3Client.send(command);

//     // Generate signed URL for the uploaded file
//     const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

//     return signedUrl;
//   } catch (error) {
//     throw new AppError('Error uploading file to S3', 500);
//   }
// };

// // Middleware to handle multiple file uploads
// export const handleMultipleUploads = (fieldName: string, maxCount: number) => {
//   return upload.array(fieldName, maxCount);
// };

// // Middleware to handle single file upload
// export const handleSingleUpload = (fieldName: string) => {
//   return upload.single(fieldName);
// }; 