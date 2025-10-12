import { prisma } from "../../config/prisma";
import {
    PropertyDeleteSchema,
    PropertyDTO,
} from "../../schemas/property.schema";

export class PropertyService {
    public async getAll(where: any, orderBy: any) {
        const property = await prisma.property.findMany({
            where: where,
            orderBy,
        });
        return property;
    }

    public async getById(_id: string) {
        return await prisma.property.findFirst({
            where: {
                id: _id,
            },
            include: {
                host: true,
                bookings: true,
                reviews: true,
            },
        });
    }

    public async create(data: PropertyDTO) {
        const property = await prisma.property.create({
            data,
        });

        return { success: true, data: property };
    }

    public async delete(data: PropertyDeleteSchema) {
        await prisma.property.delete({
            where: { id: data.id },
        });
    }
}
