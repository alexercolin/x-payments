import express from "express";
import transactionRoutes from "./routes/transaction.routes";
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors());

app.use(express.json());

app.use(transactionRoutes);

const server = app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`Press Ctrl+C to stop the server`);
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n📝 Shutting down server gracefully...");
  server.close(() => {
    console.log("✅ Server closed successfully");
    process.exit(0);
  });
});

process.on("SIGTERM", () => {
  console.log("\n📝 Shutting down server gracefully...");
  server.close(() => {
    console.log("✅ Server closed successfully");
    process.exit(0);
  });
});
