// src/controllers/escrowController.ts
import { Request, Response } from 'express';
import { EscrowService } from './escrow.service';

const escrowService = new EscrowService();

export async function createTransaction(req: Request, res: Response) {
  try {
    const result = await escrowService.createTransaction(req.body);
    console.log(result)
    res.status(201).json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTransaction(req: Request, res: Response) {
  try {
    const result = await escrowService.getTransaction(req.params.id);
    res.status(204).json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function performAction(req: Request, res: Response) {
  try {
    const result = await escrowService.updateTransaction(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getWebLink(req: Request, res: Response) {
  try {
    const result = await escrowService.getWebLink(req.params.id, req.params.action);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function submitBuyerPayment(req: Request, res: Response) {
  try {
    const result = await escrowService.submitBuyerPayment(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
