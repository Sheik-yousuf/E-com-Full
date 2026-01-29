const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const app = express();
app.use(cors({
  origin: 'http://localhost:5173', // Your Vite frontend URL
  credentials: true
}));
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/ecomall')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
// Add this with other routes
app.use('/api/payments', require('./routes/paymentRoutes'));

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
