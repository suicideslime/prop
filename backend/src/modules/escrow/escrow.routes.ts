// src/routes/escrowRoutes.ts
import { Router } from 'express';
import {
  createTransaction,
  getTransaction,
  performAction,
  getWebLink,
  submitBuyerPayment,
} from './escrow.controller';

const router = Router();

router.post('/transaction', createTransaction);
router.get('/transaction/:id', getTransaction);
router.patch('/transaction/:id', performAction);
router.get('/transaction/:id/web-link/:action', getWebLink);
router.post('/transaction/:id/buyer-payment', submitBuyerPayment);

export default router;
