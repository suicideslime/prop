import { Request, Response } from "express";
import { EscrowService, GoodsReceivedPayload } from "./escrow.service";

export const EscrowController = {
  // Create escrow user
  async setUser(req: Request, res: Response) {
    const { email, password } = req.body;
    try {
      const result = await EscrowService.setUser(email, password);
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to create escrow user" });
    }
  },

  // Login user
  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    try {
      const result = await EscrowService.loginToLightningEscrow(email, password);
      res.status(200).json(result);
    } catch (error) {
      res.status(401).json({ error: "Login failed" });
    }
  },

  // Extend session
  async extendSession(req: Request, res: Response) {
    const { session_id } = req.query;
    try {
      const result = await EscrowService.extendLightningEscrowSession(session_id as string);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: "Failed to extend session" });
    }
  },

  // Create transaction
  async createTransaction(req: Request, res: Response) {
    try {
      const result = await EscrowService.createLightningEscrowTransaction(req.body);
      res.status(201).json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to create transaction" });
    }
  },

  // Get all user transactions
  async getAllUserTransactions(req: Request, res: Response) {
    const { session_id } = req.body;
    try {
      const result = await EscrowService.getAllLightningEscrowUserTransactions(session_id);
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  },

  // Get single transaction
  async getTransaction(req: Request, res: Response) {
    const { session_id, tx } = req.body;
    try {
      const result = await EscrowService.getLightningEscrowTransaction(session_id, tx);
      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({ error: "Transaction not found" });
    }
  },

  // Create invoice
  async createInvoice(req: Request, res: Response) {
    const { session_id, invoice, tx } = req.body;
    try {
      const result = await EscrowService.createLightningEscrowInvoice(session_id, invoice, tx);
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to submit invoice" });
    }
  },

  // Seller confirms payment
  async confirmPayment(req: Request, res: Response) {
    try {
      const result = await EscrowService.sellerConfirmLightningEscrowPayment(req.body);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: "Failed to confirm payment" });
    }
  },

  // Buyer confirms goods received
  async confirmGoodsReceived(req: Request, res: Response) {
    const payload: GoodsReceivedPayload = req.body;
    try {
      const result = await EscrowService.confirmGoodsReceived(payload);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  }
};
