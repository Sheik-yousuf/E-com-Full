const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: {
    type: Number,
    unique: true,
    required: true
  },
  name: String,
  category: String,
  price: Number,
  stock: Number,
  status: String,
  lastUpdated: String,
  image: String,
  description: String
});

module.exports = mongoose.model('Product', productSchema);
