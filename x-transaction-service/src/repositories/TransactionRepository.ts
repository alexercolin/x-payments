import { Transaction } from "../services/TransactionService";
import { v4 as uuidv4 } from "uuid";

class TransactionRepository {
  private static instance: TransactionRepository;
  private arrayInMemory: Transaction[] = [];

  private constructor() {}

  static getInstance(): TransactionRepository {
    if (!TransactionRepository.instance) {
      TransactionRepository.instance = new TransactionRepository();
    }
    return TransactionRepository.instance;
  }

  async createTransaction(transaction: Transaction): Promise<Transaction> {
    const uuid = uuidv4();
    this.arrayInMemory.push({ ...transaction, id: uuid });
    return { ...transaction, id: uuid };
  }

  async getTransactions(): Promise<Transaction[]> {
    return this.arrayInMemory;
  }
}

export default TransactionRepository;
