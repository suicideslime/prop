// import { Request, Response } from 'express';
// import { paymentService } from '../services/payment.service';

// export const paymentController = {
//   createEscrow: async (req: Request, res: Response) => {
//     const escrow = await paymentService.createEscrow(req.body);
//     res.status(201).json(escrow);
//   },

//   releaseEscrow: async (req: Request, res: Response) => {
//     const result = await paymentService.releaseEscrow(req.body);
//     res.json(result);
//   },

//   refundEscrow: async (req: Request, res: Response) => {
//     const result = await paymentService.refundEscrow(req.body);
//     res.json(result);
//   },

//   getPaymentStatus: async (req: Request, res: Response) => {
//     const status = await paymentService.getPaymentStatus(req.params.id);
//     res.json(status);
//   }
// }; 