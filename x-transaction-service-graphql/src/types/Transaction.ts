export interface Transaction {
  id: string;
  amount: number;
  description: string;
  createdAt: Date;
}

export interface CreateTransactionInput {
  amount: number;
  description: string;
}

export interface TransactionResponse {
  success: boolean;
  message: string;
  transaction?: Transaction;
}
