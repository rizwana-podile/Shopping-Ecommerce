const express = require('express');
const router = express.Router();
const {
  getAssignedDeliveries,
  updateDeliveryMilestone
} = require('../controllers/deliveryController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('delivery', 'admin'));

router.get('/orders', getAssignedDeliveries);
router.put('/orders/:id/status', updateDeliveryMilestone);

module.exports = router;
