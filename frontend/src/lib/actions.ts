"use server";
import { v2 } from "cloudinary";

export const handleFileUploads = async (
    images: Array<any>
): Promise<String[]> => {
      const files: String[] = [];
      console.log('Frontend (handleFileUploads) - images:', images);
      console.log('Frontend (handleFileUploads) - images length:', images.length);
      try {
            for (const image of images) {
                  const f = (await v2.uploader.upload(image)).secure_url;
                  files.push(f);
            }
      } catch (error) {
            console.error("Error uploading images:", error);
      }
    // You can process images and push to files here
    return files;
};
