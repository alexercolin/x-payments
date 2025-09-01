import { transactionResolvers } from "./transactionResolvers.js";

// Combine all resolvers
export const resolvers = {
  Query: {
    ...transactionResolvers.Query,
  },
  Mutation: {
    ...transactionResolvers.Mutation,
  },
};
