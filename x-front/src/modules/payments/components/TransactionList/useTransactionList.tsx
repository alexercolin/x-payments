import { useState } from "react";
import { transactionService } from "../../services/transactionService";
import type { Transaction } from "../../types/paymentTypes";

export const useTransactionList = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const getTransactions = async () => {
    const transactions = await transactionService.getTransactions();
    setTransactions(transactions);
  };
  return {
    getTransactions,
    transactions,
  };
};
