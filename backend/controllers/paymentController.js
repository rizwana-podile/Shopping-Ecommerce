// Mock safe payment processor for ShopSphere demo & development

const SUPPORTED_PAYMENT_METHODS = ['UPI', 'CARD', 'NETBANKING', 'WALLET', 'COD'];

// @desc   Validate Cash on Delivery availability for Pincode
// @route  POST /api/payments/cod-check
const checkCodAvailability = async (req, res) => {
  try {
    const { pincode } = req.body;
    const normalizedPincode = String(pincode || '').trim();
    if (!/^\d{6}$/.test(normalizedPincode)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid 6-digit numeric PIN code' });
    }

    // Almost all pincodes supported, small demo blacklist for demonstration
    const restrictedPincodes = ['000000', '999999', '111111'];
    const isAvailable = !restrictedPincodes.includes(normalizedPincode);

    res.json({
      success: true,
      available: isAvailable,
      pincode: normalizedPincode,
      estimatedDays: isAvailable ? '3-4 Business Days' : 'Not Serviceable',
      codCharges: 0,
      message: isAvailable 
        ? 'Cash on Delivery is available for this address. Pay with cash or UPI on delivery.' 
        : 'Cash on Delivery is temporarily unavailable for this pincode. Please choose UPI or Card.'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Generate Mock UPI Payment QR & Intent
// @route  POST /api/payments/upi/create
const createUpiIntent = async (req, res) => {
  try {
    const { amount, orderRef = 'SPH_' + Date.now() } = req.body;
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ success: false, message: 'Please provide a valid positive payment amount' });
    }

    const upiString = `upi://pay?pa=shopsphere.pay@icici&pn=ShopSphere%20Marketplace&am=${numericAmount}&cu=INR&tn=Order%20Payment%20${orderRef}`;
    
    // Standard high-reliability QR code image generation via quickchart API or data SVG
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiString)}`;

    res.json({
      success: true,
      orderRef,
      amount: numericAmount,
      upiString,
      qrImageUrl,
      payeeVpa: 'shopsphere.pay@icici',
      payeeName: 'ShopSphere India Pvt Ltd',
      expiresIn: 300 // 5 minutes
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Process / Verify Mock Payment (UPI, Card, NetBanking, Wallet)
// @route  POST /api/payments/verify
const verifyPayment = async (req, res) => {
  try {
    const {
      method,
      amount,
      upiId,
      cardNumber,
      bankName,
      simulateFailure = false
    } = req.body;

    if (!method || typeof method !== 'string' || !SUPPORTED_PAYMENT_METHODS.includes(method.trim().toUpperCase())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid payment method (UPI, Card, NetBanking, Wallet, or COD)'
      });
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid positive payment amount'
      });
    }

    if (simulateFailure) {
      return res.status(400).json({
        success: false,
        paymentStatus: 'Failed',
        message: 'Payment was declined by the issuing bank or payment gateway. Please retry or choose another payment option.'
      });
    }

    const methodUpper = method.trim().toUpperCase();
    const txnId = 'TXN_' + methodUpper + '_' + Date.now() + '_' + Math.floor(Math.random() * 1000);

    res.json({
      success: true,
      paymentStatus: 'Paid',
      transactionId: txnId,
      amount: numericAmount,
      method,
      paidAt: new Date(),
      message: 'Payment processed and verified successfully!'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  checkCodAvailability,
  createUpiIntent,
  verifyPayment
};
