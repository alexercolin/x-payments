import "./App.css";
import { TransactionForm } from "./modules/payments/components/TransactionForm/TransactionForm";
import { TransactionList } from "./modules/payments/components/TransactionList/TransactionList";

function App() {
  return (
    <>
      <TransactionForm />
      <TransactionList />
    </>
  );
}

export default App;
