const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// 🟢 Obtener todas las transacciones
router.get('/', async (req, res) => {
  try {
    console.log("📥 Solicitando transacciones...");
    const transactions = await Transaction.find().sort({ date: -1 });
    console.log("✅ Transacciones obtenidas:", transactions.length);
    res.json(transactions);
  } catch (err) {
    console.error("❌ Error real al obtener transacciones:");
    console.error(err.name);
    console.error(err.message);
    console.error(err.stack);
    res.status(500).json({
      error: 'Error al obtener transacciones',
      details: err.message,
    });
  }
});


// 🟣 Crear una nueva transacción
router.post('/', async (req, res) => {
  try {
    const { type, category, amount, description, date } = req.body;

    const newTransaction = new Transaction({
      type,
      category,
      amount,
      description,
      date
    });

    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  } catch (err) {
    console.error('❌ Error al crear transacción:', err);
    res.status(400).json({ error: 'Error al crear la transacción', details: err.message });
  }
});

// 🔴 Eliminar una transacción
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Transaction.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Transacción no encontrada' });
    }
    res.json({ message: 'Transacción eliminada correctamente' });
  } catch (err) {
    console.error("❌ Error al eliminar transacción:", err);
    res.status(400).json({ error: 'Error al eliminar transacción', details: err.message });
  }
});

module.exports = router;
