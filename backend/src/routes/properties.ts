import express from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { protect } from "../middleware/auth";
import { prisma } from "../config/prisma";

const router = express.Router();
// const prisma = new PrismaClient();

// Validation schemas
const propertySchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    location: z.string().min(1),
    price_per_night: z.number().positive(),
    bedrooms: z.number().int().positive(),
    bathrooms: z.number().int().positive(),
    area: z.number().positive(),
    images: z.array(z.string().url()),
    amenities: z.array(z.string()),
    status: z.enum(["AVAILABLE", "RENTED", "SOLD"]).default("AVAILABLE"),
});

// Public routes
router.get("/", async (req, res) => {
    try {
        const {
            page = "1",
            limit = "10",
            minPrice,
            maxPrice,
            bedrooms,
            bathrooms,
            location,
            status,
        } = req.query;

        const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
        const take = parseInt(limit as string);

        // Build filter conditions
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const where: any = {};
        if (minPrice)
            where.price_per_night = { gte: parseFloat(minPrice as string) };
        if (maxPrice)
            where.price_per_night = {
                ...where.price_per_night,
                lte: parseFloat(maxPrice as string),
            };
        if (bedrooms) where.bedrooms = parseInt(bedrooms as string);
        if (bathrooms) where.bathrooms = parseInt(bathrooms as string);
        if (location)
            where.location = {
                contains: location as string,
                mode: "insensitive",
            };
        if (status) where.status = status;

        const [properties, total] = await Promise.all([
            prisma.property.findMany({
                where,
                include: {
                    host: {
                        select: {
                            id: true,
                            full_name: true,
                            email: true,
                            phone_number: true,
                        },
                    },
                },
                skip,
                take,
                orderBy: { created_at: "desc" },
            }),
            prisma.property.count({ where }),
        ]);

        return res.json({
            properties,
            pagination: {
                total,
                pages: Math.ceil(total / take),
                currentPage: parseInt(page as string),
                limit: take,
            },
        });
    } catch (error) {
        console.error("Error fetching properties:", error);
        return res.status(500).json({ error: "Error fetching properties" });
    }
});

router.get("/search", async (req, res) => {
    try {
        const { query } = req.query;

        if (!query) {
            return res.status(400).json({ error: "Search query is required" });
        }

        const properties = await prisma.property.findMany({
            where: {
                OR: [
                    {
                        title: {
                            contains: query as string,
                            mode: "insensitive",
                        },
                    },
                    {
                        description: {
                            contains: query as string,
                            mode: "insensitive",
                        },
                    },
                    {
                        location: {
                            contains: query as string,
                            mode: "insensitive",
                        },
                    },
                ],
            },
            include: {
                host: {
                    select: {
                        id: true,
                        full_name: true,
                        email: true,
                        phone_number: true,
                    },
                },
            },
        });

        return res.json(properties);
    } catch (error) {
        console.error("Error searching properties:", error);
        return res.status(500).json({ error: "Error searching properties" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const property = await prisma.property.findUnique({
            where: { id: req.params.id },
            include: {
                host: {
                    select: {
                        id: true,
                        full_name: true,
                        email: true,
                        phone_number: true,
                    },
                },
                reviews: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                full_name: true,
                                avatar_url: true,
                            },
                        },
                    },
                },
            },
        });

        if (!property) {
            return res.status(404).json({ error: "Property not found" });
        }

        return res.json(property);
    } catch (error) {
        console.error("Error fetching property:", error);
        return res.status(500).json({ error: "Error fetching property" });
    }
});

// Protected routes
router.use(protect);

router.post("/", async (req, res) => {
    try {
        const validatedData = propertySchema.parse(req.body);

        const property = await prisma.property.create({
            data: {
                ...validatedData,
                host: {
                    connect: { id: req.user!.id },
                },
            },
            include: {
                host: {
                    select: {
                        id: true,
                        full_name: true,
                        email: true,
                        phone_number: true,
                    },
                },
            },
        });

        res.status(201).json(property);
        return;
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error("Error creating property:", error);
        return res.status(500).json({ error: "Error creating property" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const validatedData = propertySchema.parse(req.body);

        // Check if property exists and user is the host
        const existingProperty = await prisma.property.findUnique({
            where: { id: req.params.id },
        });

        if (!existingProperty) {
            return res.status(404).json({ error: "Property not found" });
        }

        if (existingProperty.host_id !== req.user!.id) {
            return res
                .status(403)
                .json({ error: "Not authorized to update this property" });
        }

        const property = await prisma.property.update({
            where: { id: req.params.id },
            data: validatedData,
            include: {
                host: {
                    select: {
                        id: true,
                        full_name: true,
                        email: true,
                        phone_number: true,
                    },
                },
            },
        });

        res.json(property);
        return;
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error("Error updating property:", error);
        return res.status(500).json({ error: "Error updating property" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        // Check if property exists and user is the host
        const existingProperty = await prisma.property.findUnique({
            where: { id: req.params.id },
        });

        if (!existingProperty) {
            return res.status(404).json({ error: "Property not found" });
        }

        if (existingProperty.host_id !== req.user!.id) {
            return res
                .status(403)
                .json({ error: "Not authorized to delete this property" });
        }

        await prisma.property.delete({
            where: { id: req.params.id },
        });

        res.status(204).send();
        return;
    } catch (error) {
        console.error("Error deleting property:", error);
        return res.status(500).json({ error: "Error deleting property" });
    }
});

export default router;
