const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, default: '' },
  items: [{
    productId: { type: String, required: true },
    title: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number },
    quantity: { type: Number, required: true, default: 1, min: 1 },
    size: { type: String, default: '' },
    color: { type: String, default: '' },
    sellerId: { type: String },
    subtotal: { type: Number, required: true, min: 0 }
  }],
  shippingAddress: {
    fullName: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    pincode: String,
    type: String
  },
  deliveryMethod: { type: String, default: 'Standard' },
  pricing: {
    subtotal: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0 },
    couponCode: { type: String, default: '' },
    couponDiscount: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true }
  },
  paymentMethod: { 
    type: String, 
    enum: ['COD', 'UPI', 'Card', 'NetBanking', 'Wallet'], 
    required: true 
  },
  paymentStatus: { 
    type: String, 
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'], 
    default: 'Pending' 
  },
  paymentDetails: {
    transactionId: String,
    upiId: String,
    cardLast4: String,
    paidAt: Date
  },
  orderStatus: {
    type: String,
    enum: [
      'Order Placed',
      'Payment Confirmed',
      'Processing',
      'Packed',
      'Shipped',
      'Out for Delivery',
      'Delivered',
      'Cancelled',
      'Return Requested',
      'Return Approved',
      'Returned',
      'Refund Processed'
    ],
    default: 'Order Placed'
  },
  timeline: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    title: String,
    description: String,
    updatedBy: String
  }],
  trackingInfo: {
    carrier: { type: String, default: 'SphereLogistics Express' },
    trackingNumber: String,
    estimatedDelivery: String,
    liveLocation: { type: String, default: 'Central Fulfillment Center, Mumbai' }
  },
  deliveryAgentId: String,
  deliveryAgentName: String,
  returnDetails: {
    reason: String,
    requestedAt: Date,
    status: { type: String, enum: ['None', 'Requested', 'Approved', 'Rejected', 'Completed'], default: 'None' },
    refundAmount: Number
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const MongooseOrder = mongoose.models.Order || mongoose.model('Order', orderSchema);
const OrderModel = createModel('orders', MongooseOrder);

module.exports = OrderModel;
