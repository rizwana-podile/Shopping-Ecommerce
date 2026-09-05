const Order = require('../models/Order');
const { createNotification } = require('../services/notificationService');

// @desc   Get assigned deliveries for delivery staff
// @route  GET /api/delivery/orders
const getAssignedDeliveries = async (req, res) => {
  try {
    const deliveryAgentId = req.user._id || req.user.id;
    let allOrders = await Order.find({});

    // Include orders assigned to this agent or active orders ready for delivery
    const deliveryOrders = allOrders.filter(o => 
      o.deliveryAgentId === deliveryAgentId || 
      ['Packed', 'Shipped', 'Out for Delivery'].includes(o.orderStatus)
    );

    deliveryOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const pending = deliveryOrders.filter(o => ['Packed', 'Shipped'].includes(o.orderStatus)).length;
    const outForDelivery = deliveryOrders.filter(o => o.orderStatus === 'Out for Delivery').length;
    const completed = deliveryOrders.filter(o => o.orderStatus === 'Delivered').length;

    res.json({
      success: true,
      counts: {
        total: deliveryOrders.length,
        pending,
        outForDelivery,
        completed
      },
      orders: deliveryOrders
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update delivery milestone
// @route  PUT /api/delivery/orders/:id/status
const updateDeliveryMilestone = async (req, res) => {
  try {
    const { status, note, failureReason, otp } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // If marking as delivered with mock OTP verification
    if (status === 'Delivered' && otp && otp !== '1234') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Delivery OTP entered. For demo verification, use OTP: 1234.'
      });
    }

    const updatedTimeline = order.timeline || [];
    updatedTimeline.push({
      status,
      timestamp: new Date(),
      title: status === 'Delivered' ? 'Delivered to Customer' : `Courier Milestone: ${status}`,
      description: status === 'Delivered' 
        ? 'Package successfully handed over to customer and OTP verified.' 
        : (note || `Delivery progress updated by courier ${req.user.name}.`),
      updatedBy: `Courier: ${req.user.name}`
    });

    const updatePayload = {
      orderStatus: status,
      timeline: updatedTimeline,
      deliveryAgentId: req.user._id || req.user.id,
      deliveryAgentName: req.user.name
    };

    if (status === 'Delivered') {
      updatePayload.paymentStatus = 'Paid';
      updatePayload.trackingInfo = {
        ...order.trackingInfo,
        liveLocation: 'Delivered at destination address'
      };
    } else if (status === 'Out for Delivery') {
      updatePayload.trackingInfo = {
        ...order.trackingInfo,
        liveLocation: 'Out for Delivery: Courier on bike with shipment'
      };
    }

    const updatedOrder = await Order.findByIdAndUpdate(order._id || order.id, updatePayload, { new: true });

    // Customer Notification
    await createNotification({
      userId: order.userId,
      title: status === 'Delivered' 
        ? `Order Delivered! 🎉 Enjoy your purchase` 
        : `Order is ${status} 🛵`,
      message: status === 'Delivered' 
        ? `Your order ${order.orderNumber} has been delivered. Share your review on ShopSphere!` 
        : `Delivery partner ${req.user.name} is on the way with your package ${order.orderNumber}.`,
      type: status === 'Delivered' ? 'order_delivered' : 'order_out_for_delivery',
      link: `/orders/${order._id || order.id}`
    });

    res.json({
      success: true,
      message: `Delivery milestone updated to ${status}`,
      order: updatedOrder
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAssignedDeliveries,
  updateDeliveryMilestone
};
