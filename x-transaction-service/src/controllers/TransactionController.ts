import { type Request, type Response } from "express";
import TransactionService from "../services/TransactionService";

class TransactionController {
  constructor(private transactionService: TransactionService) {
    this.transactionService = transactionService;
  }

  async createTransaction(req: Request, res: Response) {
    try {
      const { amount, description } = req?.body ?? {};
      if (!amount || !description) {
        res.status(400).send("Amount and description are required");
        return;
      }
      const result = await this.transactionService.createTransaction({
        amount,
        description,
      });
      if (!result.success) {
        res.status(400).send(result.message);
        return;
      }
      res.status(201).send(result);
    } catch (error) {
      res
        .status(400)
        .send(error instanceof Error ? error.message : "Unknown error");
      return;
    }
  }

  async getTransactions(req: Request, res: Response) {
    const result = await this.transactionService.getTransactions();
    res.status(200).send(result);
  }
}

export default TransactionController;
