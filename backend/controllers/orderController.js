const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const User = require('../models/User');
const { createNotification } = require('../services/notificationService');

// @desc   Create / Place an order
// @route  POST /api/orders
const createOrder = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const {
      items,
      shippingAddress,
      deliveryMethod = 'Standard',
      pricing,
      paymentMethod,
      paymentDetails = {}
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.pincode) {
      return res.status(400).json({ success: false, message: 'Please provide a valid delivery address' });
    }

    // Verify stock availability & decrement inventory
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(400).json({ success: false, message: `Product "${item.title}" no longer exists` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${item.title}". Only ${product.stock} available.`
        });
      }
    }

    // Decrement stock
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product) {
        await Product.findByIdAndUpdate(product._id || product.id, {
          stock: Math.max(0, product.stock - item.quantity)
        });
      }
    }

    const orderNumber = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const isPaid = paymentMethod !== 'COD';

    const timeline = [
      {
        status: 'Order Placed',
        timestamp: new Date(),
        title: 'Order Confirmed',
        description: `Order ${orderNumber} has been received and confirmed by ShopSphere.`,
        updatedBy: 'Customer'
      }
    ];

    if (isPaid) {
      timeline.push({
        status: 'Payment Confirmed',
        timestamp: new Date(),
        title: `${paymentMethod} Payment Verified`,
        description: `Payment of ₹${pricing.total} received successfully. Transaction ID: ${paymentDetails.transactionId || 'TXN_' + Date.now()}`,
        updatedBy: 'Payment Gateway'
      });
    }

    const order = await Order.create({
      orderNumber,
      userId,
      customerName: req.user.name,
      customerEmail: req.user.email,
      customerPhone: req.user.phone || shippingAddress.phone || '',
      items,
      shippingAddress,
      deliveryMethod,
      pricing,
      paymentMethod,
      paymentStatus: isPaid ? 'Paid' : 'Pending',
      paymentDetails: {
        transactionId: paymentDetails.transactionId || (isPaid ? 'TXN_' + Date.now() : ''),
        upiId: paymentDetails.upiId || '',
        paidAt: isPaid ? new Date() : null
      },
      orderStatus: isPaid ? 'Payment Confirmed' : 'Order Placed',
      timeline,
      trackingInfo: {
        carrier: 'SphereLogistics Express',
        trackingNumber: 'SPH-' + Math.floor(10000000 + Math.random() * 90000000),
        estimatedDelivery: deliveryMethod === 'Express' ? 'Within 2 Days' : 'Within 4-5 Days',
        liveLocation: 'Warehouse Hub, Preparing for Dispatch'
      }
    });

    // Clear user's cart
    const cart = await Cart.findOne({ userId });
    if (cart) {
      await Cart.findByIdAndUpdate(cart._id || cart.id, { items: [], couponCode: '' });
    }

    // Trigger Notification to Customer
    await createNotification({
      userId,
      title: `Order Confirmed: ${orderNumber} 📦`,
      message: `Your order for ₹${pricing.total} has been confirmed. Expected delivery: ${order.trackingInfo.estimatedDelivery}.`,
      type: 'order_placed',
      link: `/orders/${order._id || order.id}`,
      metadata: { orderId: order._id || order.id, orderNumber }
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get user's orders
// @route  GET /api/orders
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { status } = req.query;

    let orders = await Order.find({ userId });
    if (status && status !== 'all') {
      orders = orders.filter(o => o.orderStatus.toLowerCase() === status.toLowerCase());
    }

    // Sort newest first
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get single order by ID
// @route  GET /api/orders/:id
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Verify ownership or staff access
    const isOwner = (order.userId === (req.user._id || req.user.id));
    const isStaff = ['admin', 'seller', 'delivery'].includes(req.user.role);

    if (!isOwner && !isStaff) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
    }

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Cancel an order
// @route  PUT /api/orders/:id/cancel
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const isOwner = (order.userId === (req.user._id || req.user.id));
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this order' });
    }

    if (['Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled because it is already ${order.orderStatus.toLowerCase()}.`
      });
    }

    // Restore stock
    for (const item of order.items) {
      const product = await Product.findById(item.productId);
      if (product) {
        await Product.findByIdAndUpdate(product._id || product.id, {
          stock: product.stock + item.quantity
        });
      }
    }

    const updatedTimeline = order.timeline || [];
    updatedTimeline.push({
      status: 'Cancelled',
      timestamp: new Date(),
      title: 'Order Cancelled',
      description: `Order was cancelled by ${req.user.role === 'admin' ? 'Support Admin' : 'Customer'}. ${order.paymentStatus === 'Paid' ? 'Refund of ₹' + order.pricing.total + ' will be credited to original payment method in 2-3 business days.' : ''}`,
      updatedBy: req.user.name
    });

    const updatedOrder = await Order.findByIdAndUpdate(
      order._id || order.id,
      {
        orderStatus: 'Cancelled',
        paymentStatus: order.paymentStatus === 'Paid' ? 'Refunded' : order.paymentStatus,
        timeline: updatedTimeline
      },
      { new: true }
    );

    // Notification
    await createNotification({
      userId: order.userId,
      title: `Order ${order.orderNumber} Cancelled ❌`,
      message: `Your order has been cancelled successfully. ${order.paymentStatus === 'Paid' ? 'A full refund of ₹' + order.pricing.total + ' has been initiated.' : ''}`,
      type: 'order_cancelled',
      link: `/orders/${order._id || order.id}`
    });

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      order: updatedOrder
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Request product return
// @route  POST /api/orders/:id/return
const requestReturn = async (req, res) => {
  try {
    const { reason, comment } = req.body;
    if (!reason || !String(reason).trim()) {
      return res.status(400).json({ success: false, message: 'Please provide a return reason' });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const requesterId = req.user._id || req.user.id;
    const isOwner = order.userId === requesterId;
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized to request a return for this order' });
    }

    if (order.orderStatus !== 'Delivered') {
      return res.status(400).json({
        success: false,
        message: 'Returns can only be requested for delivered orders within 7 days.'
      });
    }

    const updatedTimeline = order.timeline || [];
    updatedTimeline.push({
      status: 'Return Requested',
      timestamp: new Date(),
      title: 'Return Request Submitted',
      description: `Reason: ${String(reason).trim()}. Note: ${comment || 'No additional comment'}. Under review by seller.`,
      updatedBy: req.user.name
    });

    const updatedOrder = await Order.findByIdAndUpdate(
      order._id || order.id,
      {
        orderStatus: 'Return Requested',
        returnDetails: {
          reason: `${String(reason).trim()} - ${comment || ''}`,
          requestedAt: new Date(),
          status: 'Requested',
          refundAmount: order.pricing ? order.pricing.total : 0
        },
        timeline: updatedTimeline
      },
      { new: true }
    );

    await createNotification({
      userId: order.userId,
      title: `Return Requested for ${order.orderNumber} 🔄`,
      message: `We have received your return request for Reason: ${String(reason).trim()}. Our team will review and approve within 24 hours.`,
      type: 'return_approved',
      link: `/orders/${order._id || order.id}`
    });

    res.json({
      success: true,
      message: 'Return request submitted successfully',
      order: updatedOrder
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get invoice data for order
// @route  GET /api/orders/:id/invoice
const getInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const requesterId = req.user._id || req.user.id;
    const isOwner = order.userId === requesterId;
    const isStaff = ['admin', 'seller', 'delivery'].includes(req.user.role);
    if (!isOwner && !isStaff) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this invoice' });
    }

    const invoiceData = {
      invoiceNumber: 'INV-' + order.orderNumber.replace('ORD-', ''),
      orderNumber: order.orderNumber,
      invoiceDate: order.createdAt,
      company: {
        name: 'ShopSphere India Marketplace Pvt Ltd',
        gstin: '27AAACS1429B1Z8',
        cin: 'U72900MH2026PTC389104',
        address: 'Tower 4, Mindspace Business Park, Malad West, Mumbai, MH 400064',
        email: 'support@shopsphere.com',
        phone: '1800-266-9999'
      },
      customer: {
        name: order.customerName,
        email: order.customerEmail,
        phone: order.customerPhone,
        address: order.shippingAddress
      },
      items: order.items,
      pricing: order.pricing,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      transactionId: order.paymentDetails ? order.paymentDetails.transactionId : ''
    };

    res.json({ success: true, invoice: invoiceData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  requestReturn,
  getInvoice
};
