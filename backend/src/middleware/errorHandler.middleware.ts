import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof Error) {
    const statusCode = (err as { statusCode?: number }).statusCode || 500;
    console.error(err.stack);
    res.status(statusCode).json({
      message: err.message || 'Internal server error',
      stack: process.env.NODE_ENV === 'production' ? undefined : err.stack
    });
  } else {
    res.status(500).json({ message: 'Unknown error', error: String(err) });
  }
}; 