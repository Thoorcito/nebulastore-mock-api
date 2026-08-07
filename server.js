// server.js 
import express from 'express';
import cors from 'cors';
import { filamentsData, machinesData, ordersData } from './data.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// --- Filamentos ---

// Endpoint OK
app.get('/api/v1/filaments', (req, res) => {
  res.json(filamentsData);
});

// Endpoint Error (para la prueba en vivo)
app.get('/api/v1/filaments-error', (req, res) => {
  res.status(500).json({ error: 'Error de servidor simulado' });
});

// --- Máquinas ---

// Endpoint OK
app.get('/api/v1/machines', (req, res) => {
  res.json(machinesData);
});

// Endpoint Error (para la prueba en vivo)
app.get('/api/v1/machines-error', (req, res) => {
  res.status(500).json({ error: 'Error de servidor simulado' });
});

// --- Pedidos ---

// Endpoint OK
app.get('/api/v1/orders', (req, res) => {
  res.json(ordersData);
});

// Endpoint Error (para la prueba en vivo)
app.get('/api/v1/orders-error', (req, res) => {
  res.status(500).json({ error: 'Error de servidor simulado' });
});

// Endpoint OK para crear un pedido
app.post('/api/v1/orders', (req, res) => {
  const newOrder = {
    id: `order-${ordersData.length + 1}`,
    ...req.body,
    status: 'PENDING',
  };
  ordersData.push(newOrder);
  res.status(201).json(newOrder);
});

// Endpoint Error para crear un pedido (para la prueba en vivo)
app.post('/api/v1/orders-error', (req, res) => {
  res.status(500).json({ error: 'Error de servidor simulado' });
});

app.listen(PORT, () =>
  console.log(` Mock API corriendo en http://localhost:${PORT}`),
);
