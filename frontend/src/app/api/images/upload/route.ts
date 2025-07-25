import { v2 } from "cloudinary";
import { BlockList } from "net";
import { NextRequest, NextResponse } from "next/server";
export const handleFileUploads = async (req: NextRequest) => {
    const files: String[] = [];
    const images = (await req.formData()).getAll("image");
    console.log(images);
    try {
        for (const image of images) {
            const f = (await v2.uploader.upload(image as string)).secure_url;
            console.log(f);
            files.push(f);
        }
    } catch (error) {
        console.error("Error uploading images:", error);
        //     }
        // You can process images and push to files here
    }
    return NextResponse.json(files);
};

export { handleFileUploads as POST };
