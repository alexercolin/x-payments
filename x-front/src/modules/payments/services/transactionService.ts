import type { NewTransaction, Transaction } from "../types/paymentTypes";

const API_URL = "http://localhost:3000/transactions";

export const transactionService = {
  createTransaction: async (transaction: NewTransaction) => {
    const response = await fetch(API_URL, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(transaction),
    });
    return response.json() as Promise<Transaction>;
  },

  getTransactions: async () => {
    const response = await fetch(API_URL, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.json() as Promise<Transaction[]>;
  },
};
