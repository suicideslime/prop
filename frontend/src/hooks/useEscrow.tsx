// src/hooks/useEscrow.ts
import { api } from "@/lib/axios";

export const useEscrow = () => {
  const login = async (email: string, password: string) => {
    const res = await api.post("/login", { email, password });
    return res.data;
  };

  const createTransaction = async (payload: any) => {
    const res = await api.post("/create-transaction", payload);
    return res.data;
  };

  const createInvoice = async (payload: any) => {
    const res = await api.post("/create-invoice", payload);
    return res.data;
  };

  const confirmPayment = async (payload: any) => {
    const res = await api.post("/confirm-payment", payload);
    return res.data;
  };

  const goodsReceived = async (payload: any) => {
    const res = await api.post("/goods-received", payload);
    return res.data;
  };

  return {
    login,
    createTransaction,
    createInvoice,
    confirmPayment,
    goodsReceived,
  };
};
