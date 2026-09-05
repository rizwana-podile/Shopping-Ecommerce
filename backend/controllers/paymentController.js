// Mock safe payment processor for ShopSphere demo & development

// @desc   Validate Cash on Delivery availability for Pincode
// @route  POST /api/payments/cod-check
const checkCodAvailability = async (req, res) => {
  try {
    const { pincode } = req.body;
    if (!pincode || String(pincode).length !== 6) {
      return res.status(400).json({ success: false, message: 'Please provide a valid 6-digit PIN code' });
    }

    // Almost all pincodes supported, small demo blacklist for demonstration
    const restrictedPincodes = ['000000', '999999', '111111'];
    const isAvailable = !restrictedPincodes.includes(String(pincode));

    res.json({
      success: true,
      available: isAvailable,
      pincode,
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

    const upiString = `upi://pay?pa=shopsphere.pay@icici&pn=ShopSphere%20Marketplace&am=${amount}&cu=INR&tn=Order%20Payment%20${orderRef}`;
    
    // Standard high-reliability QR code image generation via quickchart API or data SVG
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiString)}`;

    res.json({
      success: true,
      orderRef,
      amount,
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

    if (simulateFailure) {
      return res.status(400).json({
        success: false,
        paymentStatus: 'Failed',
        message: 'Payment was declined by the issuing bank or payment gateway. Please retry or choose another payment option.'
      });
    }

    const txnId = 'TXN_' + method.toUpperCase() + '_' + Date.now() + '_' + Math.floor(Math.random() * 1000);

    res.json({
      success: true,
      paymentStatus: 'Paid',
      transactionId: txnId,
      amount,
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
