const Product = require('../models/Product');
const Order = require('../models/Order');
const Review = require('../models/Review');
const User = require('../models/User');

// @desc   Get Seller overview metrics and analytics
// @route  GET /api/seller/analytics
const getSellerAnalytics = async (req, res) => {
  try {
    const sellerId = req.user._id || req.user.id;

    // Seller's products
    const products = await Product.find({ sellerId });
    const productIds = products.map(p => p._id || p.id);

    // Find orders that include this seller's products
    const allOrders = await Order.find({});
    const sellerOrders = allOrders.filter(order =>
      (order.items || []).some(item => productIds.includes(item.productId))
    );

    let totalRevenue = 0;
    let totalUnitsSold = 0;

    for (const order of sellerOrders) {
      if (order.orderStatus === 'Cancelled') continue;
      for (const item of (order.items || [])) {
        if (productIds.includes(item.productId)) {
          totalRevenue += (item.price * item.quantity);
          totalUnitsSold += item.quantity;
        }
      }
    }

    const pendingOrders = sellerOrders.filter(o => ['Order Placed', 'Payment Confirmed', 'Processing'].includes(o.orderStatus)).length;
    const deliveredOrders = sellerOrders.filter(o => o.orderStatus === 'Delivered').length;
    const lowStockCount = products.filter(p => p.stock <= (p.reorderLevel || 5)).length;

    res.json({
      success: true,
      metrics: {
        totalRevenue,
        totalOrders: sellerOrders.length,
        totalProducts: products.length,
        totalUnitsSold,
        pendingOrders,
        deliveredOrders,
        lowStockCount,
        storeName: (req.user.sellerProfile && req.user.sellerProfile.storeName) || req.user.name
      },
      products,
      recentOrders: sellerOrders.slice(0, 10)
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get Seller products
// @route  GET /api/seller/products
const getSellerProducts = async (req, res) => {
  try {
    const sellerId = req.user._id || req.user.id;
    const products = await Product.find({ sellerId });
    res.json({ success: true, count: products.length, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Seller Add new product (starts as approved or pending)
// @route  POST /api/seller/products
const addSellerProduct = async (req, res) => {
  try {
    const sellerId = req.user._id || req.user.id;
    const sellerStoreName = (req.user.sellerProfile && req.user.sellerProfile.storeName) || req.user.name;
    const productData = req.body;

    if (!productData.title || !String(productData.title).trim()) {
      return res.status(400).json({ success: false, message: 'Product title is required' });
    }
    const priceNum = Number(productData.price);
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      return res.status(400).json({ success: false, message: 'Product price must be a positive number' });
    }
    if (productData.stock !== undefined) {
      const stockNum = Number(productData.stock);
      if (!Number.isInteger(stockNum) || stockNum < 0) {
        return res.status(400).json({ success: false, message: 'Stock must be a non-negative integer' });
      }
    }

    const discount = productData.mrp && Number(productData.mrp) > 0
      ? Math.max(0, Math.round(((Number(productData.mrp) - priceNum) / Number(productData.mrp)) * 100))
      : 0;

    const sku = `SPH-SEL-${Math.floor(1000 + Math.random() * 9000)}`;

    const newProduct = await Product.create({
      ...productData,
      title: String(productData.title).trim(),
      price: priceNum,
      sku,
      discount,
      sellerId,
      sellerName: sellerStoreName,
      approvalStatus: 'approved' // Automatically approved for demo convenience
    });

    res.status(201).json({ success: true, message: 'Product submitted successfully', product: newProduct });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Seller Update own product
// @route  PUT /api/seller/products/:id
const updateSellerProduct = async (req, res) => {
  try {
    const sellerId = req.user._id || req.user.id;
    const product = await Product.findById(req.params.id);

    if (!product || product.sellerId !== sellerId) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this product' });
    }

    const updates = { ...req.body };
    if (updates.price !== undefined) {
      const priceNum = Number(updates.price);
      if (!Number.isFinite(priceNum) || priceNum <= 0) {
        return res.status(400).json({ success: false, message: 'Product price must be a positive number' });
      }
      updates.price = priceNum;
    }
    if (updates.stock !== undefined) {
      const stockNum = Number(updates.stock);
      if (!Number.isInteger(stockNum) || stockNum < 0) {
        return res.status(400).json({ success: false, message: 'Stock must be a non-negative integer' });
      }
      updates.stock = stockNum;
    }

    const effectiveMrp = updates.mrp !== undefined ? Number(updates.mrp) : Number(product.mrp);
    const effectivePrice = updates.price !== undefined ? updates.price : Number(product.price);
    if (effectiveMrp > 0 && effectivePrice > 0) {
      updates.discount = Math.max(0, Math.round(((effectiveMrp - effectivePrice) / effectiveMrp) * 100));
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json({ success: true, message: 'Product updated successfully', product: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Seller View own Orders
// @route  GET /api/seller/orders
const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.user._id || req.user.id;
    const products = await Product.find({ sellerId });
    const productIds = products.map(p => p._id || p.id);

    const allOrders = await Order.find({});
    const sellerOrders = allOrders.filter(order =>
      (order.items || []).some(item => productIds.includes(item.productId))
    );

    sellerOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, count: sellerOrders.length, orders: sellerOrders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getSellerAnalytics,
  getSellerProducts,
  addSellerProduct,
  updateSellerProduct,
  getSellerOrders
};
