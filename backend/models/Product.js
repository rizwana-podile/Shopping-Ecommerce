const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  mrp: { type: Number, required: true, min: 0 },
  discount: { type: Number, default: 0, min: 0, max: 100 },
  taxPercent: { type: Number, default: 18, min: 0, max: 100 },
  stock: { type: Number, required: true, default: 10, min: 0 },
  reorderLevel: { type: Number, default: 5 },
  sizes: [{ type: String }],
  colors: [{ type: String }],
  images: [{ type: String }],
  specifications: {
    material: String,
    weight: String,
    dimensions: String,
    occasion: String,
    careInstructions: String,
    origin: { type: String, default: 'India' }
  },
  sellerId: { type: String, default: 'admin_seller' },
  sellerName: { type: String, default: 'ShopSphere Official' },
  sellerRating: { type: Number, default: 4.8 },
  approvalStatus: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected', 'suspended'], 
    default: 'approved' 
  },
  returnPolicy: { type: String, default: '7 Days Return & Replacement Available' },
  warranty: { type: String, default: '6 Months Brand Warranty' },
  rating: { type: Number, default: 4.2, min: 0, max: 5 },
  numReviews: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  isDealOfTheDay: { type: Boolean, default: false },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const MongooseProduct = mongoose.models.Product || mongoose.model('Product', productSchema);
const ProductModel = createModel('products', MongooseProduct);

module.exports = ProductModel;
