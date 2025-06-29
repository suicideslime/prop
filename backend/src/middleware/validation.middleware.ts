import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

export const validate = (schema: AnyZodObject) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({ message: 'Validation failed', errors: error.errors });
    } else {
      res.status(400).json({ message: 'Validation failed', error: String(error) });
    }
  }
}; 