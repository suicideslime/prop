import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma = new PrismaClient() as any

export const createAmenity = async (req: Request, res: Response) => {
  try {
    const { name, icon } = req.body;

    const amenity = await prisma.amenity.create({
      data: {
        name,
        icon,
      },
    });

    res.status(201).json({
      data: {
        amenity,
      },
    });
  } catch (error) {
    console.error('Create amenity error:', error);
    res.status(500).json({
      message: 'Error creating amenity',
    });
  }
};

export const getAmenities = async (req: Request, res: Response) => {
  try {
    const amenities = await prisma.amenity.findMany({
      orderBy: {
        name: 'asc',
      },
    });

    res.json({
      data: {
        amenities,
      },
    });
  } catch (error) {
    console.error('Get amenities error:', error);
    res.status(500).json({
      message: 'Error fetching amenities',
    });
  }
};

export const getAmenity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const amenity = await prisma.amenity.findUnique({
      where: { id },
    });

    if (!amenity) {
      return res.status(404).json({
        message: 'Amenity not found',
      });
    }

    res.json({
      data: {
        amenity,
      },
    });
  } catch (error) {
    console.error('Get amenity error:', error);
    res.status(500).json({
      message: 'Error fetching amenity',
    });
  }
};

export const updateAmenity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, icon } = req.body;

    const amenity = await prisma.amenity.update({
      where: { id },
      data: {
        name,
        icon,
      },
    });

    res.json({
      data: {
        amenity,
      },
    });
  } catch (error) {
    console.error('Update amenity error:', error);
    res.status(500).json({
      message: 'Error updating amenity',
    });
  }
};

export const deleteAmenity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.amenity.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    console.error('Delete amenity error:', error);
    res.status(500).json({
      message: 'Error deleting amenity',
    });
  }
}; 