const express = require('express');
const router = express.Router();
const {
  getSellerAnalytics,
  getSellerProducts,
  addSellerProduct,
  updateSellerProduct,
  getSellerOrders
} = require('../controllers/sellerController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('seller', 'admin'));

router.get('/analytics', getSellerAnalytics);
router.get('/products', getSellerProducts);
router.post('/products', addSellerProduct);
router.put('/products/:id', updateSellerProduct);
router.get('/orders', getSellerOrders);

module.exports = router;
