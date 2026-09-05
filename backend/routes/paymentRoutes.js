const express = require('express');
const router = express.Router();
const {
  checkCodAvailability,
  createUpiIntent,
  verifyPayment
} = require('../controllers/paymentController');

router.post('/cod-check', checkCodAvailability);
router.post('/upi/create', createUpiIntent);
router.post('/verify', verifyPayment);

module.exports = router;
