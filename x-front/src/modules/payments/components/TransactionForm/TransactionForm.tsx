import { useTransactionForm } from "./useTransactionForm";
import { Form } from "../../../../components/ui/form";
import { FormField } from "../../../../components/ui/form";
import { FormItem } from "../../../../components/ui/form";
import { FormLabel } from "../../../../components/ui/form";
import { FormControl } from "../../../../components/ui/form";
import { FormMessage } from "../../../../components/ui/form";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

export const TransactionForm = () => {
  const { form, handleSubmit } = useTransactionForm();

  return (
    <div>
      <h1>Transaction Form</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="number"
                    value={
                      typeof field.value === "number" ||
                      typeof field.value === "string"
                        ? field.value
                        : ""
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button variant="outline" type="submit">
            Send
          </Button>
        </form>
      </Form>
    </div>
  );
};
