const mongoose = require('mongoose');

// Definir la estructura del documento (Schema)
const transactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['income', 'expense'], // ingreso o gasto
    required: true
  },
  category: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Crear el modelo
const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;
