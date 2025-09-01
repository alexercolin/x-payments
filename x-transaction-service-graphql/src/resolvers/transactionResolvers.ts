import TransactionService from "../services/TransactionService.js";
import { CreateTransactionInput } from "../types/Transaction.js";

export interface Context {
  transactionService: TransactionService;
}

export interface CreateTransactionArgs {
  input: CreateTransactionInput;
}

export interface GetTransactionArgs {
  id: string;
}

export const transactionResolvers = {
  Query: {
    // Get all transactions
    transactions: async (_: any, __: any, context: Context) => {
      try {
        return await context.transactionService.getTransactions();
      } catch (error) {
        throw new Error(
          `Failed to fetch transactions: ${
            error instanceof Error ? error.message : "Unknown error"
          }`
        );
      }
    },

    // Get a specific transaction by ID
    transaction: async (_: any, args: GetTransactionArgs, context: Context) => {
      try {
        const transaction = await context.transactionService.getTransactionById(
          args.id
        );
        return transaction;
      } catch (error) {
        throw new Error(
          `Failed to fetch transaction: ${
            error instanceof Error ? error.message : "Unknown error"
          }`
        );
      }
    },
  },

  Mutation: {
    // Create a new transaction
    createTransaction: async (
      _: any,
      args: CreateTransactionArgs,
      context: Context
    ) => {
      try {
        return await context.transactionService.createTransaction(args.input);
      } catch (error) {
        return {
          success: false,
          message:
            error instanceof Error ? error.message : "Unknown error occurred",
          transaction: null,
        };
      }
    },
  },
};
