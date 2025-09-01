import TransactionRepository from "../repositories/TransactionRepository.js";
import {
  Transaction,
  CreateTransactionInput,
  TransactionResponse,
} from "../types/Transaction.js";

class TransactionService {
  constructor(private transactionRepository: TransactionRepository) {}

  async createTransaction(
    input: CreateTransactionInput
  ): Promise<TransactionResponse> {
    // Validation - same as original service
    if (input.amount <= 0) {
      throw new Error("Amount must be greater than 0");
    }

    if (!input.description || input.description.trim().length === 0) {
      throw new Error("Description is required");
    }

    try {
      const transaction = await this.transactionRepository.createTransaction(
        input
      );

      return {
        success: true,
        message: "Transaction created successfully",
        transaction,
      };
    } catch (error) {
      throw new Error(
        `Failed to create transaction: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }

  async getTransactions(): Promise<Transaction[]> {
    return this.transactionRepository.getTransactions();
  }

  async getTransactionById(id: string): Promise<Transaction | null> {
    if (!id || id.trim().length === 0) {
      throw new Error("Transaction ID is required");
    }

    return this.transactionRepository.getTransactionById(id);
  }
}

export default TransactionService;
