const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const wishlistSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  products: [{
    productId: { type: String, required: true },
    title: String,
    image: String,
    price: Number,
    mrp: Number,
    discount: Number,
    rating: Number,
    stock: Number,
    addedAt: { type: Date, default: Date.now }
  }],
  updatedAt: { type: Date, default: Date.now }
});

const MongooseWishlist = mongoose.models.Wishlist || mongoose.model('Wishlist', wishlistSchema);
const WishlistModel = createModel('wishlists', MongooseWishlist);

module.exports = WishlistModel;
