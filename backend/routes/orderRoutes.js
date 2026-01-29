const express = require('express');
const Order = require('../models/Order');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// CREATE ORDER
router.post('/', auth, async (req, res) => {
  const order = new Order({
    userId: req.userId,
    items: req.body.items,
    total: req.body.total
  });

  await order.save();
  res.json({ message: 'Order placed', order });
});

// GET ORDER HISTORY
router.get('/', auth, async (req, res) => {
  const orders = await Order.find({ userId: req.userId });
  res.json(orders);
});

module.exports = router;
