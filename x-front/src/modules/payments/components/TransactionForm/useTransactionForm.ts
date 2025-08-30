import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { transactionService } from "../../services/transactionService";

const formSchema = z.object({
  amount: z.coerce.number().min(1),
  description: z.string().min(1),
});

export const useTransactionForm = () => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      description: "",
    },
  });

  const handleSubmit = (data: z.infer<typeof formSchema>) => {
    transactionService.createTransaction(data);
  };

  return { form, handleSubmit };
};
