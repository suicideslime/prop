// src/services/escrow.service.ts
import axios from "axios";

const ESCROW_API_URL = "https://api.escrow.com/2017-09-01";
const ESCROW_REDIRECT = "https://api.trustless.work"
const ESCROW_AUTH = {
  username: process.env.ESCROW_EMAIL!,
  password: process.env.ESCROW_API_KEY!,
};
interface ExtendedSessionResponse {
  expiry: string;        // Unix timestamp (as string)
  session_id: string;    // New or extended session key
  status: string;        // Should be "success"
  user: string;          // User ID
}
interface CreateTransactionPayload {
  session_id: string;
  buyer_email: string;
  goods_or_services: "goods" | "services";
  title: string;
  description: string;
  fee_payer: "buyer" | "seller";
  amount: number; // amount in sats
}

interface CreateTransactionResponse {
  status: string;        // e.g. "success"
  transaction_id?: string;
  message?: string;      // optional error or confirmation message
}
interface GetAllUserTransactionsPayload {
  session_id: string;
}

interface Transaction {
  id: string;
  title: string;
  amount: number;
  status: string;
  created_at: string;
  [key: string]: any; // optional fields depending on API
}

interface GetAllUserTransactionsResponse {
  status: string; // should be "success"
  transactions: Transaction[];
}
interface GetTransactionPayload {
  session_id: string;
  tx: string; // Transaction ID
}

interface SingleTransaction {
  id: string;
  title: string;
  amount: number;
  status: string;
  description: string;
  buyer_email: string;
  fee_payer: string;
  created_at: string;
  [key: string]: any; // other possible fields
}

interface GetTransactionResponse {
  status: string; // e.g. "success"
  transaction: SingleTransaction;
}
interface CreateInvoicePayload {
  session_id: string;
  invoice: string;
  tx: string; // transaction ID
}

interface CreateInvoiceResponse {
  status: string; // "success" or "error"
  message?: string;
  [key: string]: any; // optionally include any other fields returned
}
interface ConfirmPaymentSellerPayload {
  session_id: string;
  tx: string;
}

interface ConfirmPaymentSellerResponse {
  status: string; // "success" or "error"
  message?: string;
  [key: string]: any;
}
export interface GoodsReceivedPayload {
  session_id: string;
  tx: string;
}

export interface GoodsReceivedResponse {
  status: "success";
  data: {
    status: "goods received";
    expires: string;
    description: string;
    buyer_email: string;
    invoice: string;
    fee_payer: "buyer" | "seller";
    buyer: string;
    goods_or_services: "goods" | "services";
    id: string;
    shipping_link: string;
    title: string;
    created: string;
    seller: string;
    pmthash: string;
    amount: string;
  };
}


export const EscrowService = {
  // setting an escrow user 
  async setUser(email: string, password: string) {
    try {
      const response = await axios.post('https://app.lightningescrow.io/setuser/v2/', {
        email,
        password
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      console.log('Response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Error setting user:', error.response?.data || error.message);
      throw error;
    }
  },
  // create escrow transaction
  async  createLightningEscrowTransaction(payload: CreateTransactionPayload): Promise<CreateTransactionResponse> {
    try {
      const response = await axios.post("https://app.lightningescrow.io/settx/v2/", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      console.log("Transaction created:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("Failed to create transaction:", error.response?.data || error.message);
      throw error;
    }
  }
 ,
 //login to escrow /create a user
  async  loginToLightningEscrow(email: string, password: string) {
    try {
      const response = await axios.post(
        'https://app.lightningescrow.io/login/v2/',
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
  
      console.log('Login successful:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Login failed:', error.response?.data || error.message);
      throw error;
    }
  }
  ,
  //get all escrow transactions
  async  getAllLightningEscrowUserTransactions(sessionId: string): Promise<GetAllUserTransactionsResponse> {
    try {
      const response = await axios.post("https://app.lightningescrow.io/getallusertxs/v2/", {
        session_id: sessionId,
      }, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      console.log("Fetched transactions:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("Failed to fetch user transactions:", error.response?.data || error.message);
      throw error;
    }
  }
  ,
  //extending escrow session
  async extendLightningEscrowSession(sessionId: string) {
    try {
      const response = await axios.get(
        `https://app.lightningescrow.io/extend-session/`,
        {
          params: {
            session_id: sessionId,
          },
        }
      )
  
      console.log('Session extended:', response.data);
      return response.data; // Contains session_id, expiry, user, etc.
    } catch (error: any) {
      console.error('Failed to extend session:', error.response?.data || error.message);
      throw error;
    }
  },
  //getting lightning escrow transaction
  async  getLightningEscrowTransaction(sessionId: string, transactionId: string): Promise<GetTransactionResponse> {
    try {
      const response = await axios.post("https://app.lightningescrow.io/gettx/v2/", {
        session_id: sessionId,
        tx: transactionId,
      }, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      console.log("Fetched transaction:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("Failed to fetch transaction:", error.response?.data || error.message);
      throw error;
    }
  },
  // creating an invoice
  async  createLightningEscrowInvoice(
  sessionId: string,
  invoice: string,
  transactionId: string
): Promise<CreateInvoiceResponse> {
  try {
    const response = await axios.post(
      "https://app.lightningescrow.io/setinvoice/v2/",
      {
        session_id: sessionId,
        invoice,
        tx: transactionId,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Invoice submitted:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Failed to submit invoice:", error.response?.data || error.message);
    throw error;
  }
},

async  sellerConfirmLightningEscrowPayment(
  payload: ConfirmPaymentSellerPayload
): Promise<ConfirmPaymentSellerResponse> {
  try {
    const response = await axios.post<ConfirmPaymentSellerResponse>(
      "https://app.lightningescrow.io/confirmpayment/v2/",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Payment confirmed:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Failed to confirm payment:", error.response?.data || error.message);
    throw error;
  }
},
 async  confirmGoodsReceived(
  payload: GoodsReceivedPayload
): Promise<GoodsReceivedResponse> {
  try {
    const response = await axios.post<GoodsReceivedResponse>(
      "https://app.lightningescrow.io/goodsreceived/v2/",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Goods received confirmed:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error confirming goods received:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.message || "Failed to confirm goods received"
    );
  }
}


};
