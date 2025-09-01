import { Transaction, CreateTransactionInput } from "../types/Transaction.js";
import { v4 as uuidv4 } from "uuid";

class TransactionRepository {
  private static instance: TransactionRepository;
  private transactions: Transaction[] = [];

  private constructor() {}

  static getInstance(): TransactionRepository {
    if (!TransactionRepository.instance) {
      TransactionRepository.instance = new TransactionRepository();
    }
    return TransactionRepository.instance;
  }

  async createTransaction(input: CreateTransactionInput): Promise<Transaction> {
    const transaction: Transaction = {
      id: uuidv4(),
      amount: input.amount,
      description: input.description,
      createdAt: new Date(),
    };

    this.transactions.push(transaction);
    return transaction;
  }

  async getTransactions(): Promise<Transaction[]> {
    return [...this.transactions]; // Return a copy to prevent external mutations
  }

  async getTransactionById(id: string): Promise<Transaction | null> {
    return (
      this.transactions.find((transaction) => transaction.id === id) || null
    );
  }
}

export default TransactionRepository;
