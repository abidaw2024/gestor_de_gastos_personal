import React from 'react';
import '../styles/totalIngresos.css';

const TotalAmount = ({ transactions }) => {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalAmount = totalIncome - totalExpense;

  return (
    <div className="total-amount">
      <h3>Resumen Financiero</h3>
      
      {/* Contenedor flex */}
      <div className="totales">
        <p>💰 Ingresos: <strong>{totalIncome.toFixed(2)}</strong></p>
        <p>💸 Gastos: <strong>{totalExpense.toFixed(2)}</strong></p>
        <p>📊 Balance: <strong>{totalAmount.toFixed(2)}</strong></p>
      </div>
    </div>
  );
};

export default TotalAmount;
