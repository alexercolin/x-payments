import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema/typeDefs.js";
import { resolvers } from "./resolvers/index.js";
import TransactionRepository from "./repositories/TransactionRepository.js";
import TransactionService from "./services/TransactionService.js";
import { ApolloServer } from "@apollo/server";

const transactionRepository = TransactionRepository.getInstance();
const transactionService = new TransactionService(transactionRepository);

// Create Apollo Server instance
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start the server
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
  context: async () => {
    // Provide the transaction service to resolvers through context
    return {
      transactionService,
    };
  },
});

console.log(`🚀 GraphQL Server ready at: ${url}`);
console.log(`📊 GraphQL Playground available at: ${url}`);
console.log(`Press Ctrl+C to stop the server`);

// Graceful shutdown - same pattern as original service
process.on("SIGINT", () => {
  console.log("\n📝 Shutting down GraphQL server gracefully...");
  server.stop().then(() => {
    console.log("✅ GraphQL Server closed successfully");
    process.exit(0);
  });
});

process.on("SIGTERM", () => {
  console.log("\n📝 Shutting down GraphQL server gracefully...");
  server.stop().then(() => {
    console.log("✅ GraphQL Server closed successfully");
    process.exit(0);
  });
});
