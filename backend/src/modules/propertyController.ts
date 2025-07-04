// import { Request, Response } from 'express';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// export const getAllProperties = async (req: Request, res: Response) => {
//   try {
//     const properties = await prisma.property.findMany({
//       include: { owner: { select: { id: true, name: true, email: true } } },
//     });
//     res.json(properties);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch properties.' });
//   }
// };

// export const getPropertyById = async (req: Request, res: Response) => {
//   const { id } = req.params;
//   try {
//     const property = await prisma.property.findUnique({
//       where: { id },
//       include: { owner: { select: { id: true, name: true, email: true } } },
//     });
//     if (!property) {
//       return res.status(404).json({ error: 'Property not found.' });
//     }
//     res.json(property);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch property.' });
//   }
// }; 