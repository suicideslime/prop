import { catchAsync } from "../../lib/handlers";
import {
    propertyCreateSchema,
    propertyDeleteSchema,
} from "../../schemas/property.schema";
import { PropertyService } from "./properties.services";

export class PropertyController {
    constructor(private readonly propertyService: PropertyService) {}

    public getAll = catchAsync(async (req, res, next) => {
        const {
            page = "1",
            limit = "10",
            minPrice,
            maxPrice,
            bedrooms,
            bathrooms,
            location,
        } = req.query;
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
        const prop = await this.propertyService.getAll(where);

        return res.json({
            success: true,
            data: prop,
        });
    });

    public getById = catchAsync(async (req, res, next) => {
        const {id} = req.params;
        const prop = await this.propertyService.getById(
            id as unknown as string
        );
        return res.json({
            success: true,
            data: prop,
        });
    });

    public create = catchAsync(async (req, res, next) => {
        const data = propertyCreateSchema.parse({
            ...req.body,
            host_id: req.user?.id,
        });
        const id = req.params;
        const prop = await this.propertyService.create(data);

        return res.json({
            success: true,
            data: prop,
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
            message: "Delete successfull",
        });
    });
}
