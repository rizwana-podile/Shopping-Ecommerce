const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const reviewSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: { type: String, default: '' },
  comment: { type: String, required: true },
  verifiedPurchase: { type: Boolean, default: true },
  images: [{ type: String }],
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const MongooseReview = mongoose.models.Review || mongoose.model('Review', reviewSchema);
const ReviewModel = createModel('reviews', MongooseReview);

module.exports = ReviewModel;
