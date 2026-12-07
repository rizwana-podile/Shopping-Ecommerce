const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const Cart = require('../models/Cart');

// @desc   Get user's wishlist
// @route  GET /api/wishlist
const getWishlist = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    let wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({ userId, products: [] });
    }

    res.json({
      success: true,
      wishlist: wishlist.products || []
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Add product to wishlist
// @route  POST /api/wishlist
const addToWishlist = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let wishlist = await Wishlist.findOne({ userId });
    if (!wishlist) {
      wishlist = await Wishlist.create({ userId, products: [] });
    }

    let products = wishlist.products || [];
    const exists = products.some(p => p.productId === productId);

    if (!exists) {
      products.push({
        productId,
        title: product.title,
        image: product.images && product.images[0] ? product.images[0] : '',
        price: product.price,
        mrp: product.mrp,
        discount: product.discount,
        rating: product.rating,
        stock: product.stock,
        addedAt: new Date()
      });
      await Wishlist.findByIdAndUpdate(wishlist._id || wishlist.id, { products }, { new: true });
    }

    res.json({
      success: true,
      message: 'Product added to wishlist',
      wishlist: products
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Remove product from wishlist
// @route  DELETE /api/wishlist/:productId
const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { productId } = req.params;

    let wishlist = await Wishlist.findOne({ userId });
    if (!wishlist) {
      return res.status(404).json({ success: false, message: 'Wishlist not found' });
    }

    const products = (wishlist.products || []).filter(p => p.productId !== productId);
    await Wishlist.findByIdAndUpdate(wishlist._id || wishlist.id, { products }, { new: true });

    res.json({
      success: true,
      message: 'Product removed from wishlist',
      wishlist: products
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Move wishlist item to cart
// @route  POST /api/wishlist/move-to-cart
const moveToCart = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { productId, size = '', color = '' } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.stock <= 0) {
      return res.status(400).json({ success: false, message: 'Item is currently out of stock' });
    }

    const targetSize = size || (Array.isArray(product.sizes) && product.sizes[0]) || 'Standard';
    const targetColor = color || (Array.isArray(product.colors) && product.colors[0]) || 'Default';
    const primaryImage = (Array.isArray(product.images) && product.images[0]) || '';

    // Add to cart
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = await Cart.create({ userId, items: [], couponCode: '' });
    }

    let cartItems = [...(cart.items || [])];
    const itemIndex = cartItems.findIndex(
      i => i.productId === productId && i.size === targetSize && i.color === targetColor
    );
    if (itemIndex > -1) {
      if (cartItems[itemIndex].quantity + 1 > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Cannot add more. Only ${product.stock} items left in stock.`
        });
      }
      cartItems[itemIndex] = {
        ...cartItems[itemIndex],
        quantity: cartItems[itemIndex].quantity + 1
      };
    } else {
      cartItems.push({
        productId,
        title: product.title,
        image: primaryImage,
        price: product.price,
        mrp: product.mrp,
        discount: product.discount,
        quantity: 1,
        size: targetSize,
        color: targetColor,
        stock: product.stock,
        sellerId: product.sellerId
      });
    }
    await Cart.findByIdAndUpdate(cart._id || cart.id, { items: cartItems }, { new: true });

    // Remove from wishlist
    let wishlist = await Wishlist.findOne({ userId });
    if (wishlist) {
      const remaining = (wishlist.products || []).filter(p => p.productId !== productId);
      await Wishlist.findByIdAndUpdate(wishlist._id || wishlist.id, { products: remaining }, { new: true });
    }

    res.json({
      success: true,
      message: 'Item moved from Wishlist to Cart'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  moveToCart
};
