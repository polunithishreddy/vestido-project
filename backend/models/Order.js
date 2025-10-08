const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' }, // The customer
  orderItems: [
    {
      name: { type: String, required: true },
      qty: { type: Number, required: true },
      imageUrl: { type: String, required: true },
      price: { type: Number, required: true },
      product: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Product' },
    },
  ],
  totalPrice: { type: Number, required: true, default: 0.0 },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);