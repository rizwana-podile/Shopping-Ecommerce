const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

const calculateCartTotals = async (items, couponCode = '') => {
  let subtotal = 0;
  let totalMrp = 0;

  for (const item of items) {
    subtotal += Number(item.price) * Number(item.quantity);
    totalMrp += Number(item.mrp || item.price) * Number(item.quantity);
  }

  const mrpDiscount = Math.max(0, totalMrp - subtotal);
  let couponDiscount = 0;
  let appliedCoupon = null;

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase().trim(), isActive: true });
    if (coupon) {
      const now = new Date();
      if (!coupon.expiryDate || new Date(coupon.expiryDate) > now) {
        if (subtotal >= (coupon.minOrderValue || 0)) {
          if (coupon.discountType === 'percentage') {
            couponDiscount = Math.min(
              coupon.maxDiscount || 1000,
              Math.round((subtotal * coupon.discountValue) / 100)
            );
          } else {
            couponDiscount = Math.min(subtotal, coupon.discountValue);
          }
          appliedCoupon = coupon;
        }
      }
    }
  }

  // Delivery fee: Free for orders >= ₹999, else ₹70
  const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 70;
  // Tax: 5% GST included
  const tax = Math.round((subtotal - couponDiscount) * 0.05);
  const total = Math.max(0, subtotal - couponDiscount + deliveryFee + tax);

  return {
    subtotal,
    totalMrp,
    mrpDiscount,
    couponDiscount,
    appliedCoupon,
    deliveryFee,
    tax,
    total
  };
};

// @desc   Get user cart with calculated totals
// @route  GET /api/cart
const getCart = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({ userId, items: [], couponCode: '' });
    }

    // Verify current stock for each cart item
    let hasStockChange = false;
    for (const item of cart.items) {
      const product = await Product.findById(item.productId);
      if (product) {
        item.stock = product.stock;
        if (item.quantity > product.stock) {
          item.quantity = Math.max(1, product.stock);
          hasStockChange = true;
        }
      }
    }

    if (hasStockChange) {
      cart = await Cart.findByIdAndUpdate(cart._id || cart.id, { items: cart.items }, { new: true });
    }

    const totals = await calculateCartTotals(cart.items, cart.couponCode);

    res.json({
      success: true,
      cart: {
        id: cart._id || cart.id,
        items: cart.items,
        couponCode: cart.couponCode,
        ...totals
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Add item to cart
// @route  POST /api/cart
const addToCart = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { productId, quantity = 1, size = '', color = '' } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    const targetQty = Number(quantity);
    if (!Number.isInteger(targetQty) || targetQty < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be a positive integer' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.stock <= 0) {
      return res.status(400).json({ success: false, message: 'Sorry, this product is currently out of stock' });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = await Cart.create({ userId, items: [], couponCode: '' });
    }

    let items = cart.items || [];
    const existingIndex = items.findIndex(
      item => item.productId === productId && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      const newQty = items[existingIndex].quantity + targetQty;
      if (newQty > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Cannot add more. Only ${product.stock} items left in stock.`
        });
      }
      items[existingIndex].quantity = newQty;
    } else {
      if (targetQty > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} items left in stock.`
        });
      }
      items.push({
        productId,
        title: product.title,
        image: product.images && product.images[0] ? product.images[0] : '',
        price: product.price,
        mrp: product.mrp,
        discount: product.discount,
        quantity: targetQty,
        size: size || (product.sizes && product.sizes[0] ? product.sizes[0] : ''),
        color: color || (product.colors && product.colors[0] ? product.colors[0] : ''),
        stock: product.stock,
        sellerId: product.sellerId
      });
    }

    cart = await Cart.findByIdAndUpdate(cart._id || cart.id, { items }, { new: true });
    const totals = await calculateCartTotals(cart.items, cart.couponCode);

    res.json({
      success: true,
      message: 'Product added to cart',
      cart: {
        id: cart._id || cart.id,
        items: cart.items,
        couponCode: cart.couponCode,
        ...totals
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update item quantity in cart
// @route  PUT /api/cart/item
const updateQuantity = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { productId, size = '', color = '', quantity } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 0) {
      return res.status(400).json({ success: false, message: 'Quantity must be a non-negative integer' });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const product = await Product.findById(productId);
    let items = cart.items || [];
    const index = items.findIndex(
      item => item.productId === productId && item.size === size && item.color === color
    );

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    if (qty === 0) {
      items.splice(index, 1);
    } else {
      if (product && qty > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} items available in stock.`
        });
      }
      items[index].quantity = qty;
    }

    cart = await Cart.findByIdAndUpdate(cart._id || cart.id, { items }, { new: true });
    const totals = await calculateCartTotals(cart.items, cart.couponCode);

    res.json({
      success: true,
      message: 'Cart updated',
      cart: {
        id: cart._id || cart.id,
        items: cart.items,
        couponCode: cart.couponCode,
        ...totals
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Remove item from cart
// @route  DELETE /api/cart/item
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { productId, size, color } = req.body;

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const items = (cart.items || []).filter(
      item => !(item.productId === productId && item.size === size && item.color === color)
    );

    cart = await Cart.findByIdAndUpdate(cart._id || cart.id, { items }, { new: true });
    const totals = await calculateCartTotals(cart.items, cart.couponCode);

    res.json({
      success: true,
      message: 'Item removed from cart',
      cart: {
        id: cart._id || cart.id,
        items: cart.items,
        couponCode: cart.couponCode,
        ...totals
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Clear cart
// @route  DELETE /api/cart
const clearCart = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const cart = await Cart.findOne({ userId });
    if (cart) {
      await Cart.findByIdAndUpdate(cart._id || cart.id, { items: [], couponCode: '' }, { new: true });
    }
    res.json({ success: true, message: 'Cart cleared successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Apply promotional coupon
// @route  POST /api/cart/coupon
const applyCoupon = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { couponCode } = req.body;

    if (!couponCode) {
      return res.status(400).json({ success: false, message: 'Please enter a coupon code' });
    }

    const codeUpper = couponCode.toUpperCase().trim();
    const coupon = await Coupon.findOne({ code: codeUpper, isActive: true });

    if (!coupon) {
      return res.status(400).json({ success: false, message: 'Invalid or expired coupon code' });
    }

    if (coupon.expiryDate && new Date(coupon.expiryDate) <= new Date()) {
      return res.status(400).json({ success: false, message: 'This coupon has expired' });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart || !cart.items || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    const totals = await calculateCartTotals(cart.items, codeUpper);
    if (!totals.appliedCoupon) {
      return res.status(400).json({
        success: false,
        message: `Minimum order value for ${codeUpper} is ₹${coupon.minOrderValue}`
      });
    }

    cart = await Cart.findByIdAndUpdate(cart._id || cart.id, { couponCode: codeUpper }, { new: true });

    res.json({
      success: true,
      message: `Coupon ${codeUpper} applied successfully! You saved ₹${totals.couponDiscount}.`,
      cart: {
        id: cart._id || cart.id,
        items: cart.items,
        couponCode: codeUpper,
        ...totals
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Remove applied coupon
// @route  DELETE /api/cart/coupon
const removeCoupon = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    let cart = await Cart.findOne({ userId });
    if (cart) {
      cart = await Cart.findByIdAndUpdate(cart._id || cart.id, { couponCode: '' }, { new: true });
    }
    const totals = await calculateCartTotals(cart ? cart.items : [], '');
    res.json({
      success: true,
      message: 'Coupon removed',
      cart: {
        id: cart ? (cart._id || cart.id) : null,
        items: cart ? cart.items : [],
        couponCode: '',
        ...totals
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  applyCoupon,
  removeCoupon
};
