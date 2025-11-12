import { useEffect, useState } from "react";

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const API_TRANSACTIONS_URL = "http://localhost:3000/api/transactions";

  // 🟢 Obtener transacciones iniciales
  const fetchTransactions = async () => {
    try {
      const testRes = await fetch("http://localhost:3000/api/test");
      const testData = await testRes.json();
      setMessage(testData.message);

      const transRes = await fetch(API_TRANSACTIONS_URL);
      const transData = await transRes.json();
      console.log("📦 Transacciones obtenidas:", transData);
      setTransactions(transData);
    } catch (error) {
      console.error("Error al obtener datos del backend:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // 🟡 Crear nueva transacción (POST)
  const addTransaction = async (newTransaction) => {
    try {
      const res = await fetch(API_TRANSACTIONS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTransaction),
      });

      const data = await res.json();
      console.log("✅ Transacción creada:", data);

      // Actualiza la lista local
      setTransactions((prev) => [data, ...prev]);
      return data;
    } catch (error) {
      console.error("Error al agregar transacción:", error);
    }
  };

  // 🔴 Eliminar transacción
  const deleteTransaction = async (transactionId) => {
    try {
      const response = await fetch(`${API_TRANSACTIONS_URL}/${transactionId}`, {
        method: "DELETE",
      });

      const data = await response.json();
      console.log("🗑️ Transacción eliminada:", data);

      setTransactions((prev) => prev.filter((t) => t._id !== transactionId));
    } catch (error) {
      console.error("Error al eliminar la transacción:", error);
    }
  };

  return { transactions, message, loading, addTransaction, deleteTransaction };
};
