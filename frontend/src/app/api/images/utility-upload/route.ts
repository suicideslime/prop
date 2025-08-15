import { v2 } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";
export const handleFileUploads = async (req: NextRequest) => {
    const image = (await req.formData()).get("utility_bill")
    console.log(image)
    try {
        
            const f = (await v2.uploader.upload(image as string)).secure_url
            return NextResponse.json(f)
    } catch (error) {
        console.error("Error uploading images:", error);
        //     }
        // You can process images and push to files here
        return NextResponse.json("An error occurred");
    }
};

export { handleFileUploads as POST };


