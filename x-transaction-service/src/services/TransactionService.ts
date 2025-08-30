import TransactionRepository from "../repositories/TransactionRepository";

export interface Transaction {
  amount: number;
  description: string;
  id?: string;
}

class TransactionService {
  constructor(private transactionRepository: TransactionRepository) {
    this.transactionRepository = transactionRepository;
  }

  async createTransaction(transaction: Transaction): Promise<{
    success: boolean;
    message: string;
    transaction: Transaction;
  }> {
    if (transaction.amount <= 0) {
      throw new Error("Amount must be greater than 0");
    }

    if (!transaction.description) {
      throw new Error("Description is required");
    }

    const createdTransaction =
      await this.transactionRepository.createTransaction(transaction);
    return {
      success: true,
      message: "Transaction created successfully",
      transaction: createdTransaction,
    };
  }

  async getTransactions(): Promise<Transaction[]> {
    return this.transactionRepository.getTransactions();
  }
}

export default TransactionService;
