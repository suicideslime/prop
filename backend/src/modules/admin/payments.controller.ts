import { NextFunction, Request, Response } from "express";
import { prisma } from "../../config/prisma";
export const getAllPayments = async(req:Request,res:Response,next:NextFunction)=>{
    const payments = await prisma.payment.findMany({})
    return res.status(200).json({
        message:"All payments fetched successfully",
        data:payments,
    })
}