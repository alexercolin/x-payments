export const typeDefs = `#graphql
  # Transaction type definition
  type Transaction {
    id: ID!
    amount: Float!
    description: String!
    createdAt: String!
  }

  # Input type for creating a transaction
  input CreateTransactionInput {
    amount: Float!
    description: String!
  }

  # Response type for transaction creation
  type TransactionResponse {
    success: Boolean!
    message: String!
    transaction: Transaction
  }

  # Query type - defines all available queries
  type Query {
    # Get all transactions
    transactions: [Transaction!]!
    
    # Get a specific transaction by ID
    transaction(id: ID!): Transaction
  }

  # Mutation type - defines all available mutations
  type Mutation {
    # Create a new transaction
    createTransaction(input: CreateTransactionInput!): TransactionResponse!
  }
`;
