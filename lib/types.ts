export interface Transaction {
  id: string;
  marketing: Marketing;
  transaction_number: string;
  date: string;
  cargo_fee: number;
  total_balance: number;
  grand_total: number;
  status: "lunas" | "belum_lunas";
}

export interface Marketing {
  id: string;
  name: string;
  email: string;
}

export interface Commission {
  marketing: string;
  bulan: string;
  omzet: number;
  komisi_persen: string;
  komisi_nominal: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface Payment {
  payment: {
    id: number;
    date: string;
    amount: number;
    method: string;
    note: string;
  };
  total_paid: number;
  remaining_debt: number;
  is_paid_off: boolean;
}

export interface PaymentRequest {
  amount: number;
  method: "cash" | "transfer";
  note?: string;
}

export interface TransactionDetailData {
  transaction: TransactionWithPayments;
  total_paid: string;
  remaining_debt: number;
  is_paid_off: boolean;
}

export interface TransactionWithPayments {
  id: number;
  marketing_id: number;
  transaction_number: string;
  date: string;
  cargo_fee: number;
  total_balance: number;
  grand_total: number;
  status: "lunas" | "belum_lunas";
  created_at: string | null;
  updated_at: string | null;
  payments: PaymentItem[];
}

export interface PaymentItem {
  id: number;
  transaction_id: number;
  date: string;
  amount: string;
  method: "cash" | "transfer";
  note: string | null;
  created_at: string;
  updated_at: string;
}
