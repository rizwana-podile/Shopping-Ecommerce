const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true },
  description: { type: String, required: true },
  discountType: { type: String, enum: ['percentage', 'flat'], default: 'percentage' },
  discountValue: { type: Number, required: true, min: 0 },
  minOrderValue: { type: Number, default: 0, min: 0 },
  maxDiscount: { type: Number, default: 1000, min: 0 },
  categoryRestriction: { type: String, default: '' },
  usageLimit: { type: Number, default: 1000, min: 1 },
  usedCount: { type: Number, default: 0, min: 0 },
  isActive: { type: Boolean, default: true },
  expiryDate: { type: Date, default: () => new Date(Date.now() + 30*24*60*60*1000) },
  createdAt: { type: Date, default: Date.now }
});

const MongooseCoupon = mongoose.models.Coupon || mongoose.model('Coupon', couponSchema);
const CouponModel = createModel('coupons', MongooseCoupon);

module.exports = CouponModel;
