const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const transactionRoutes = require('./routes/transactions');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/transactions', transactionRoutes);
app.get('/api/test', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente 🚀' });
});

// 🟢 Conexión a MongoDB y luego arrancar el servidor
mongoose
  .connect('mongodb+srv://abigail:abi123@cluster0.lxkpzwk.mongodb.net/expenseTracker?appName=Cluster0')
  .then(() => {
    console.log('✅ Conectado a MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error('❌ Error al conectar MongoDB:', err));
