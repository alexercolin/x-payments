export type NewTransaction = {
  amount: number;
  description: string;
};

export type Transaction = NewTransaction & {
  id: string;
};
