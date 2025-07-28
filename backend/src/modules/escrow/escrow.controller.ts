import { Request, Response } from "express";
import { EscrowService } from "./escrow.service";
import { AppError } from "../../middleware/errorHandler";

export const EscrowController = {
  async createTransaction(req: Request, res: Response) {
    try {
      const result = await EscrowService.createTransaction(req.body);
      return res.status(201).json(result);
    } catch (error: any) {
      console.error(error);
      throw new AppError("Failed to create escrow transaction", 500);
    }
  },

  async generateLoginLink(req: Request, res: Response) {
    try {
      const result = await EscrowService.generateEscrowLoginLink(req.body.email);
      return res.status(200).json(result);
    } catch (error: any) {
      console.error(error);
      throw new AppError("Could not generate login link", 500);
    }
  },

  async getTransactionStatus(req: Request, res: Response) {
    try {
      const result = await EscrowService.getTransactionStatus(req.params.id);
      return res.status(200).json(result);
    } catch (error: any) {
      console.error(error);
      throw new AppError("Could not fetch transaction status", 500);
    }
  },

  async releaseFunds(req: Request, res: Response) {
    try {
      const result = await EscrowService.releaseFunds(req.params.id);
      return res.status(200).json(result);
    } catch (error: any) {
      console.error(error);
      throw new AppError("Failed to release funds", 500);
    }
  },
};
