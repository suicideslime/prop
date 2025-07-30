// src/services/EscrowService.ts
import axios from 'axios';

const ESCROW_API_URL = 'https://api.escrow.com/2017-09-01';
const ESCROW_AUTH = {
  username: process.env.ESCROW_EMAIL!,
  password: process.env.ESCROW_API_KEY!,
};

export class EscrowService {
  async createTransaction(data: any) {
    try{
      const res = await axios.post(`${ESCROW_API_URL}/transaction`, data, {
        auth: ESCROW_AUTH,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        }
      });
      return res.data;
    }catch(error:any){
      console.error("error", error.message)
    }
   
  }

  async getTransaction(id: string) {
    const res = await axios.get(`${ESCROW_API_URL}/transaction/${id}`, {
      auth: ESCROW_AUTH,
    });
    return res.data;
  }

  async updateTransaction(id: string, actionData: any) {
    const res = await axios.patch(`${ESCROW_API_URL}/transaction/${id}`, actionData, {
      auth: ESCROW_AUTH,
    });
    return res.data;
  }

  async getWebLink(id: string, action: string) {
    const res = await axios.get(`${ESCROW_API_URL}/transaction/${id}/web_link/${action}`, {
      auth: ESCROW_AUTH,
    });
    return res.data;
  }

  async submitBuyerPayment(id: string, paymentData: any) {
    const res = await axios.post(`${ESCROW_API_URL}/transaction/${id}/buyer_payment`, paymentData, {
      auth: ESCROW_AUTH,
    });
    return res.data;
  }
}
