const express = require('express');
const Cart = require('../models/Cart');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// ADD / UPDATE CART
router.post('/', auth, async (req, res) => {
  const cart = await Cart.findOneAndUpdate(
    { userId: req.userId },
    { items: req.body.items },
    { upsert: true, new: true }
  );
  res.json(cart);
});

// GET CART
router.get('/', auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.userId });
  res.json(cart);
});

module.exports = router;
