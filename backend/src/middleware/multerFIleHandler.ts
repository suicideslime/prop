// src/middleware/multerFIleHandler.ts
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const projectRoot = path.resolve(__dirname, '../../');
const uploadBaseDir = path.join(projectRoot, 'uploads');

console.log(`[Multer Init] Resolved Project Root: ${projectRoot}`);
console.log(`[Multer Init] Resolved Base Upload Dir: ${uploadBaseDir}`);

if (!fs.existsSync(uploadBaseDir)) {
    try {
        fs.mkdirSync(uploadBaseDir, { recursive: true });
        console.log(`[Multer Init] Successfully created base upload directory: ${uploadBaseDir}`);
    } catch (error: unknown) { // Explicitly type error as unknown
        let errorMessage = 'An unknown error occurred.';
        if (error instanceof Error) { // Type guard to narrow 'error' to 'Error'
            errorMessage = error.message;
        }
        console.error(`[Multer Init ERROR] Failed to create base upload directory "${uploadBaseDir}": ${errorMessage}`);
        // For server startup, you might want to throw or exit if directory creation is critical
        // throw new Error(`Server startup failed: ${errorMessage}`);
        // process.exit(1);
    }
} else {
    console.log(`[Multer Init] Base upload directory already exists: ${uploadBaseDir}`);
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const propertyUploadDir = path.join(uploadBaseDir, 'properties');

        console.log(`[Multer Destination] Attempting to save file "${file.originalname}" to: ${propertyUploadDir}`);

        if (!fs.existsSync(propertyUploadDir)) {
            try {
                fs.mkdirSync(propertyUploadDir, { recursive: true });
                console.log(`[Multer Destination] Successfully created property upload directory: ${propertyUploadDir}`);
            } catch (error: unknown) { // Explicitly type error as unknown
                let errorMessage = 'An unknown error occurred.';
                if (error instanceof Error) { // Type guard
                    errorMessage = error.message;
                }
                console.error(`[Multer Destination ERROR] Failed to create property upload directory "${propertyUploadDir}": ${errorMessage}`);
                // Corrected: Provide both error and an empty/intended destination string
                cb(new Error(`Failed to create upload directory: ${errorMessage}`), ''); // <-- FIX 1: Add empty string for destination
                return;
            }
        } else {
            console.log(`[Multer Destination] Property upload directory already exists: ${propertyUploadDir}`);
        }

        // Corrected: Always call cb with null for error and the destination string for success
        cb(null, propertyUploadDir); // <-- FIX 2: Correct success callback signature
        console.log(`[Multer Destination] Destination set for "${file.originalname}" to: ${propertyUploadDir}`);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const fileExtension = path.extname(file.originalname);
        const filename = `${file.fieldname}-${uniqueSuffix}${fileExtension}`;
        console.log(`[Multer Filename] Generating filename for "${file.originalname}": ${filename}`);
        cb(null, filename);
    }
});

const upload = multer({ storage: storage });

export default upload;




// const handleFile = (image) => {
// }