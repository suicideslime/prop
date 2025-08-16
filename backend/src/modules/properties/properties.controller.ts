import { ZodError } from "zod";
import { catchAsync } from "../../lib/handlers";
import {
    propertyCreateSchema,
    propertyDeleteSchema,
} from "../../schemas/property.schema";
import { PropertyService } from "./properties.services";
import path from "path";
import { Request } from "express";
import { Prisma } from "@prisma/client";

interface CustomRequest extends Request {
    files: {
        [fieldname: string]: Express.Multer.File[];
    };
    user?: {
        id: string;
        email: string;
        role: string;
    };
}

export class PropertyController {
    constructor(private readonly propertyService: PropertyService) {}

    public getAll = catchAsync(async (req, res, next) => {
        const {
            page = "1",
            limit = "10",
            minPrice,
            search,
            maxPrice,
            bedrooms,
            sort,
            bathrooms,
            location,
        } = req.query;

        const where: Prisma.PropertyWhereInput = {};
        let orderBy: Prisma.PropertyOrderByWithRelationInput = {
            created_at: "desc",
        };
        if (sort == "date_asc") {
            orderBy = { created_at: "desc" };
        }
        if (sort == "date_desc") {
            orderBy = { created_at: "asc" };
        }
        if (sort == "price_asc") {
            orderBy = { price_per_night: "asc" };
        }
        if (sort == "price_desc") {
            orderBy = { price_per_night: "desc" };
        }
        if (search) {
            where.OR = [
                {
                    title: {
                        contains: search.toString() as string,
                        mode: "insensitive",
                    },
                },
                {
                    location: {
                        contains: search.toString() as string,
                        mode: "insensitive",
                    },
                },
            ];
        }
        if (minPrice)
            where.price_per_night = { gte: parseFloat(minPrice as string) };
        if (maxPrice)
            where.price_per_night = {
                lte: parseFloat(maxPrice as string),
            };
        if (bedrooms) where.bedrooms = parseInt(bedrooms as string);
        if (bathrooms) where.bathrooms = parseInt(bathrooms as string);
        if (location)
            where.location = {
                contains: location as string,
                mode: "insensitive",
            };

        const prop = await this.propertyService.getAll(where, orderBy);

        return res.json({
            success: true,
            data: prop,
        });
    });

    public create_img = async (req: CustomRequest, res: any, next: any) => {
        console.log("BODY:", req.body);
        console.log("FILES:", req.files);

        console.log("Backend (create_img) - req.files:", req.files);
        console.log(
            "Backend (create_img) - req.files.images:",
            (req.files as any)?.images
        );
        try {
            const parsedBody = propertyCreateSchema.safeParse(req.body);

            if (!parsedBody.success) {
                console.error(
                    "Validation Error (Zod):",
                    parsedBody.error.errors
                );
                return res.status(400).json({
                    success: false,
                    message: "Validation failed for property data.",
                    errors: parsedBody.error.errors,
                });
            }

            const propertyData = parsedBody.data;

            const files = req.files as {
                [fieldname: string]: Express.Multer.File[];
            };

            if (!files || !files.images || files.images.length === 0) {
                return res
                    .status(400)
                    .json({ success: false, message: "No images uploaded." });
            }

            const uploadsBaseDirectory = path.join(
                path.resolve(__dirname),
                "uploads"
            );

            const urlFriendlyImagePaths = files.images.map((file) => {
                const relativePathFromUploads = path.relative(
                    uploadsBaseDirectory,
                    file.path
                );
                const urlPath = `/uploads/${relativePathFromUploads.replace(
                    /\\/g,
                    "/"
                )}`;
                console.log(
                    `[Property Controller] Original file.path: ${file.path}`
                );
                console.log(
                    `[Property Controller] Storing URL-friendly path: ${urlPath}`
                );
                return urlPath;
            });

            const newProperty = {
                ...propertyData,
                images: urlFriendlyImagePaths,
            };

            console.log("Final Property Object for DB:", newProperty);

            const createdProperty = await this.propertyService.create(
                newProperty
            );
            console.log(
                "Backend (create_img) - Property successfully saved to DB:",
                createdProperty
            );

            // --- FIXED: Mapping from createdProperty.data.images ---
            const imagesForFrontendResponse = createdProperty.data.images.map(
                (imagePath: string) => {
                    return `http://localhost:3002${imagePath}`; // Make sure 3002 is your actual backend port!
                }
            );

            console.log(
                "Backend - Images array PREPARED FOR FRONTEND:",
                imagesForFrontendResponse
            );

            res.status(201).json({
                success: true,
                message: "Property created successfully!",
                property: {
                    ...createdProperty.data,
                    images: imagesForFrontendResponse,
                },
            });
        } catch (error) {
            console.error("Server error during property creation:", error);
            if (error instanceof ZodError) {
                return res.status(400).json({
                    success: false,
                    message: "Validation failed.",
                    errors: error.errors,
                });
            }
            next(error);
        }
    };

    public create = catchAsync(async (req, res, next) => {
        const parsed = propertyCreateSchema.parse({
            ...req.body,
            host_id: req.user?.id,
            area: Number(req.body.area),
            price_per_night: Number(req.body.price_per_night),
            bedrooms: Number(req.body.bedrooms),
            bathrooms: Number(req.body.bathrooms),
            max_guests: req.body.max_guests
                ? Number(req.body.max_guests)
                : undefined,
            utility_bill: req.body.utility_bill,
        });

        const property = await this.propertyService.create(parsed);

        return res.status(201).json({
            success: true,
            data: property.data,
        });
    });

    public delete = catchAsync(async (req, res, next) => {
        const _data = propertyDeleteSchema.parse({
            id: req.params.id,
            host_id: req.user?.id,
        });

        await this.propertyService.delete(_data);

        return res.json({
            success: true,
            message: "Delete successful",
        });
    });
    public getById = catchAsync(async (req, res, next) => {
        const { id } = req.params;
        const prop = await this.propertyService.getById(
            id as unknown as string
        );
        return res.json({
            success: true,
            data: prop,
        });
    });
}
