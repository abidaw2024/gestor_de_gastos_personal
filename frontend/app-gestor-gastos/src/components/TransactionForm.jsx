import { useState } from "react";
import '../styles/formularios.css';


export const TransactionForm = ({ onAdd }) => {
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  // 🟢 Categorías predefinidas
  const categories = {
    income: ["Salario", "Ventas", "Inversiones", "Regalos"],
    expense: ["Comida", "Transporte", "Vivienda", "Ocio", "Educación"],
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      type,
      category,
      amount: parseFloat(amount),
      description,
    };

    onAdd(newTransaction);
    setCategory("");
    setAmount("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Agregar transacción</h2>

      {/* Tipo de transacción */}
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Ingreso</option>
        <option value="expense">Gasto</option>
      </select>

      {/* Categoría (dependiente del tipo) */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      >
        <option value="">Selecciona una categoría</option>
        {categories[type].map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Monto */}
      <input
        type="number"
        placeholder="Monto"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      {/* Descripción */}
      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Guardar</button>
    </form>
  );
};

export default TransactionForm;
