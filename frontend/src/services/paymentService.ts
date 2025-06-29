import { api } from './api';

interface CreatePaymentIntentData {
  bookingId: string;
  amount: number;
  currency: string;
}

interface PaymentIntent {
  id: string;
  clientSecret: string;
  amount: number;
  currency: string;
  status: string;
}

export const paymentService = {
  async createPaymentIntent(data: CreatePaymentIntentData): Promise<PaymentIntent> {
    const response = await api.post('/payments/create-intent', data);
    return response.data;
  },

  async confirmPayment(paymentIntentId: string): Promise<void> {
    await api.post(`/payments/${paymentIntentId}/confirm`);
  },

  async getPaymentHistory(): Promise<any[]> {
    const response = await api.get('/payments/history');
    return response.data;
  },

  async getPayoutHistory(): Promise<any[]> {
    const response = await api.get('/payments/payouts');
    return response.data;
  },

  async requestPayout(amount: number): Promise<void> {
    await api.post('/payments/payouts', { amount });
  },
}; 