const SERVICE_FEE_PERCENTAGE = 0.02; // 2%

export interface PaymentDetails {
  amount: number;
  description: string;
  email: string;
  name: string;
  phone?: string;
  metadata?: Record<string, any>;
}

export const calculateServiceFee = (amount: number): number => {
  return amount * SERVICE_FEE_PERCENTAGE;
};

export const calculateTotalAmount = (amount: number): number => {
  const serviceFee = calculateServiceFee(amount);
  return amount + serviceFee;
};

export const processPayment = async (paymentDetails: PaymentDetails): Promise<{success: boolean, reference?: string, error?: string, authorization_url?: string}> => {
  try {
    console.log("Initializing payment:", paymentDetails);
    // TODO: Integrate with backend payment API
    // Placeholder: Simulate successful payment
    const reference = `demo-ref-${Date.now()}`;
    const authorization_url = `${window.location.origin}/payment/verify?ref=${reference}`;
    const paymentRecord = {
      ...paymentDetails,
      reference,
      status: 'pending',
      date: new Date().toISOString(),
    };
    const existingPayments = JSON.parse(localStorage.getItem('payments') || '[]');
    existingPayments.push(paymentRecord);
    localStorage.setItem('payments', JSON.stringify(existingPayments));
    return {
      success: true,
      reference,
      authorization_url
    };
  } catch (error) {
    console.error("Payment processing failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Payment processing failed"
    };
  }
};

export const getPaymentHistory = (email: string): any[] => {
  const payments = JSON.parse(localStorage.getItem('payments') || '[]');
  return payments.filter((payment: any) => payment.email === email);
};
