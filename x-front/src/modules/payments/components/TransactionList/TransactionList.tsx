import { useTransactionList } from "./useTransactionList";
import type { Transaction } from "../../types/paymentTypes";
import { Button } from "../../../../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";

export const TransactionList = () => {
  const { transactions, getTransactions } = useTransactionList();

  const columns = [
    {
      header: "Amount",
      accessorKey: "amount",
    },
    {
      header: "Description",
      accessorKey: "description",
    },
    {
      header: "Transaction ID",
      accessorKey: "id",
    },
  ];
  return (
    <div>
      <h1 className="mb-5 mt-5">Transaction List</h1>
      <Button variant="outline" onClick={getTransactions}>
        Get Transactions
      </Button>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.accessorKey}>{column.header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              {columns.map((column) => (
                <TableCell key={column.accessorKey}>
                  {transaction[column.accessorKey as keyof Transaction]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
