// src/routes/admin/users.ts
import express, { Request, Response } from "express";

import { parsePagination } from "../../utils/pagination";
import { prisma } from "../../config/prisma";
const router = express.Router();

export const properties = async (req: Request, res: Response) => {
    const { page, limit, skip } = parsePagination(req.query);
    const q = req.query.q?.toString();
    const minPrice = parseFloat((req.query.min_price as string) || "0");
    const maxPrice = parseFloat((req.query.max_price as string) || "1e12");
    const location = req.query.location?.toString();

    const where: any = { price_per_night: { gte: minPrice, lte: maxPrice } };
    if (q)
        where.OR = [
            { title: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
        ];
    if (location) where.location = { contains: location, mode: "insensitive" };

    const [total, properties] = await prisma.$transaction([
        prisma.property.count({ where }),
        prisma.property.findMany({
            where,
            skip,
            take: limit,
            orderBy: { created_at: "desc" },
            include: {
                host: { select: { id: true, email: true, full_name: true } },
            },
        }),
    ]);

    res.json({
        data: properties,
        meta: { page, limit, total, pages: Math.ceil(total / limit) },
        error: null,
    });
};
export const getProperty = async(req:Request,res:Response)=>{
    try{
        const {id} = req.params
        const property = await prisma.property.findUnique({
            where:{id}
        })
        if(!property){
            return res.status(404).json({errror:"Property not found"})
        }
        return res.status(200).json({success:true,data:property})
    }catch(error){
        console.error("Error fetching property:",error)
        return res.status(500).json({error:"Internal server error"})
    }
}
export const editProperties = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = req.user!;
    const data = req.body!;
    console.log(data);

    const property = await prisma.property.findUnique({
      where: { id },
    });
    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    const isHost = property.host_id === user.id;
    const isAdmin = user.role === "ADMIN";

    if (!isHost && !isAdmin) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const updatedProperty = await prisma.property.update({
      where: { id },
      data: {
        title: data.title ?? property.title,
        description: data.description ?? property.description,
        location: data.location ?? property.location,
        price_per_night: data.price_per_night
          ? parseFloat(data.price_per_night)
          : property.price_per_night,
        bedrooms: data.bedrooms ? parseInt(data.bedrooms, 10) : property.bedrooms,
        bathrooms: data.bathrooms ? parseInt(data.bathrooms, 10) : property.bathrooms,
        area: data.area ? parseFloat(data.area) : property.area,
        max_guests: data.max_guests
          ? parseInt(data.max_guests, 10)
          : property.max_guests,
        amenities: data.amenities ?? property.amenities,
        images: data.images ?? property.images,
        utility_bill: data.utility_bill ?? property.utility_bill,
      },
      select: {
        id: true,
        title: true,
        description: true,
        location: true,
        price_per_night: true,
        bedrooms: true,
        bathrooms: true,
        area: true,
        images: true,
        amenities: true,
        max_guests: true,
        utility_bill: true,
        updated_at: true,
        host_id: true,
      },
    });

    return res.status(200).json({ success: true, data: updatedProperty });
  } catch (error) {
    console.error("Error updating property:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};
