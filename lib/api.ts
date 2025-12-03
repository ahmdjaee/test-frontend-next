import {
  ApiResponse,
  Commission,
  Payment,
  PaymentRequest,
  Transaction,
  TransactionDetailData,
} from "./types";

export const BASE_URL = "http://127.0.0.1:8000";

export async function getAllTransactions(): Promise<Transaction[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/transactions`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch transactions");
    }

    const result: ApiResponse<Transaction[]> = await response.json();
    return result.data;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
}

export async function getAllCommissions(): Promise<Commission[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/commissions`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch commissions");
    }

    const result: ApiResponse<Commission[]> = await response.json();
    return result.data;
  } catch (error) {
    console.error("Error fetching commissions:", error);
    return [];
  }
}

export const getTransactionPayments = async (
  transactionId: string
): Promise<ApiResponse<TransactionDetailData>> => {

  try {
    const response = await fetch(`${BASE_URL}/api/transactions/${transactionId}/payments`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Gagal mengambil data pembayaran.");
    }

    return data as ApiResponse<TransactionDetailData>;
  } catch (error: any) {
    console.error("API Error:", error);
    throw new Error(error.message || "Terjadi kesalahan tak terduga saat menghubungi server.");
  }
};

export const createPayment = async (
  transactionId: string,
  paymentData: PaymentRequest
): Promise<ApiResponse<Payment[]>> => {
  try {
    const response = await fetch(`${BASE_URL}/api/transactions/${transactionId}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Gagal memproses pembayaran.");
    }

    const result: ApiResponse<Payment[]> = await response.json();
    return result;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
