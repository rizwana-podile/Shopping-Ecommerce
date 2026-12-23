const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  items: [{
    productId: { type: String, required: true },
    title: String,
    image: String,
    price: { type: Number, min: 0 },
    mrp: Number,
    discount: Number,
    quantity: { type: Number, default: 1, min: 1 },
    size: String,
    color: String,
    stock: Number,
    sellerId: String
  }],
  couponCode: { type: String, default: '' },
  updatedAt: { type: Date, default: Date.now }
});

const MongooseCart = mongoose.models.Cart || mongoose.model('Cart', cartSchema);
const CartModel = createModel('carts', MongooseCart);

module.exports = CartModel;
