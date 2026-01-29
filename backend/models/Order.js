// const mongoose = require('mongoose');

// const orderSchema = new mongoose.Schema({
//   userId: String,
//   items: Array,
//   total: Number,
//   createdAt: { type: Date, default: Date.now }
// });

// // module.exports = mongoose.model('Order', orderSchema);
// const mongoose = require('mongoose');

// const orderSchema = new mongoose.Schema({
//   userId: String,
//   items: [{
//     productId: Number,
//     name: String,
//     price: Number,
//     quantity: Number,
//     image: String
//   }],
//   total: Number,
//   shippingAddress: {
//     fullName: String,
//     email: String,
//     phone: String,
//     address: String,
//     city: String,
//     state: String,
//     zipCode: String
//   },
//   paymentMethod: String,
//   status: {
//     type: String,
//     enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
//     default: 'processing'
//   },
//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('Order', orderSchema);

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: String,
  items: [{
    productId: Number,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  total: Number,
  shippingAddress: {
    fullName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String
  },
  paymentMethod: {
    type: String,
    enum: ['Credit Card', 'Razorpay', 'Cash on Delivery'],
    default: 'Razorpay'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentId: String,
  orderId: String,
  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'processing'
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);