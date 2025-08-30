import { type Request, type Response, Router } from "express";
import TransactionController from "../controllers/TransactionController";
import TransactionService from "../services/TransactionService";
import TransactionRepository from "../repositories/TransactionRepository";

const router = Router();

const transactionRepository = TransactionRepository.getInstance();
const transactionService = new TransactionService(transactionRepository);
const transactionController = new TransactionController(transactionService);

router.post("/transactions", (req: Request, res: Response) => {
  transactionController.createTransaction(req, res);
});

router.get("/transactions", (req: Request, res: Response) => {
  transactionController.getTransactions(req, res);
});

export default router;
