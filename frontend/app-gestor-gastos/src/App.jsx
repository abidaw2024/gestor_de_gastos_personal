import { useTransactions } from "./hooks/useTransactions";
import TransacionList from "./components/TransacionList";
import TransactionForm from "./components/TransactionForm";
import TotalAmount from "./components/TotalAmount";
import CategoryChart from "./components/ExpenseChart";
import IncomeChart from "./components/IncomeChart";

import "./styles/layout.css"; // 👉 crea este CSS
import "./styles/graphic.css"

function App() {
  const { transactions, message, loading, addTransaction } = useTransactions();

  return (
    <div className="app-container">
      <h1>Mis Finanzas</h1>
      {/* Contenedor principal con flex */}
      <div className="main-content">
        <div className="left-column">
          <TotalAmount transactions={transactions} />
          <TransactionForm onAdd={addTransaction} />
        </div>
        <div className="category-chart">
        <CategoryChart transactions={transactions}/>
        <IncomeChart transactions={transactions} />
        </div>
      </div>

      <TransacionList transactions={transactions} />
    </div>
  );
}

export default App;
