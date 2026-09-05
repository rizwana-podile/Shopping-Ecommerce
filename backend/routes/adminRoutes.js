const express = require('express');
const router = express.Router();
const {
  getAdminAnalytics,
  getAdminProducts,
  addAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
  updateProductApproval,
  restockInventory,
  getAdminOrders,
  updateOrderStatus,
  getAdminUsers,
  updateSellerStatus
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/analytics', getAdminAnalytics);
router.get('/products', getAdminProducts);
router.post('/products', addAdminProduct);
router.put('/products/:id', updateAdminProduct);
router.delete('/products/:id', deleteAdminProduct);
router.put('/products/:id/approval', updateProductApproval);
router.put('/inventory/:id', restockInventory);

router.get('/orders', getAdminOrders);
router.put('/orders/:id/status', updateOrderStatus);

router.get('/users', getAdminUsers);
router.put('/sellers/:id/status', updateSellerStatus);

module.exports = router;
