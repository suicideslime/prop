import { NextFunction, Request, Response } from "express";

type asyncExpressFunction = (
    req: Request,
    res: Response,
    next: NextFunction
) => Promise<any>;

export const catchAsync = (fn: asyncExpressFunction) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            console.log(req.body);
            await fn(req, res, next);
        } catch (error) {
            console.error("Error in catchAsync:", error);
            next(error);
        }
    };
};
