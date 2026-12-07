const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const Coupon = require('../models/Coupon');
const SupportTicket = require('../models/SupportTicket');
const { createNotification } = require('../services/notificationService');

// @desc   Get Admin overview analytics calculated dynamically from database
// @route  GET /api/admin/analytics
const getAdminAnalytics = async (req, res) => {
  try {
    const orders = await Order.find({});
    const products = await Product.find({});
    const users = await User.find({});
    const tickets = await SupportTicket.find({});

    const totalSales = orders
      .filter(o => o.orderStatus !== 'Cancelled')
      .reduce((sum, o) => sum + (o.pricing ? o.pricing.total : 0), 0);

    const totalOrders = orders.length;
    const totalCustomers = users.filter(u => u.role === 'customer').length;
    const totalSellers = users.filter(u => u.role === 'seller').length;
    const totalProducts = products.length;

    const pendingOrders = orders.filter(o => ['Order Placed', 'Payment Confirmed', 'Processing', 'Packed'].includes(o.orderStatus)).length;
    const deliveredOrders = orders.filter(o => o.orderStatus === 'Delivered').length;
    const cancelledOrders = orders.filter(o => o.orderStatus === 'Cancelled').length;
    const returnOrders = orders.filter(o => ['Return Requested', 'Return Approved', 'Returned'].includes(o.orderStatus)).length;
    const refundOrders = orders.filter(o => o.orderStatus === 'Refund Processed' || o.paymentStatus === 'Refunded').length;

    // Category Sales breakdown
    const categorySalesMap = {};
    for (const order of orders) {
      if (order.orderStatus === 'Cancelled') continue;
      for (const item of (order.items || [])) {
        const product = products.find(p => (p._id || p.id) === item.productId);
        const cat = (product && product.category) || 'General Fashion';
        categorySalesMap[cat] = (categorySalesMap[cat] || 0) + (item.subtotal || item.price * item.quantity);
      }
    }
    const categoryPerformance = Object.entries(categorySalesMap).map(([category, revenue]) => ({
      category,
      revenue
    })).sort((a, b) => b.revenue - a.revenue);

    // Recent 7 days revenue calculation
    const dailyRevenue = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayStr = d.toISOString().split('T')[0];
      const dayLabel = d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });

      const dayOrders = orders.filter(o => {
        const orderDate = new Date(o.createdAt).toISOString().split('T')[0];
        return orderDate === dayStr && o.orderStatus !== 'Cancelled';
      });

      const dayTotal = dayOrders.reduce((sum, o) => sum + (o.pricing ? o.pricing.total : 0), 0);
      dailyRevenue.push({
        date: dayLabel,
        revenue: dayTotal,
        orders: dayOrders.length
      });
    }

    // Top selling products
    const productSalesCount = {};
    for (const order of orders) {
      for (const item of (order.items || [])) {
        productSalesCount[item.productId] = (productSalesCount[item.productId] || 0) + item.quantity;
      }
    }
    const topProducts = products
      .map(p => ({
        id: p._id || p.id,
        title: p.title,
        brand: p.brand,
        price: p.price,
        image: p.images ? p.images[0] : '',
        stock: p.stock,
        unitsSold: productSalesCount[p._id || p.id] || 0
      }))
      .sort((a, b) => b.unitsSold - a.unitsSold)
      .slice(0, 5);

    // Inventory status summary
    const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= (p.reorderLevel || 5)).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;

    res.json({
      success: true,
      metrics: {
        totalSales,
        totalOrders,
        totalCustomers,
        totalSellers,
        totalProducts,
        pendingOrders,
        deliveredOrders,
        cancelledOrders,
        returnOrders,
        refundOrders,
        lowStockCount,
        outOfStockCount,
        openTickets: tickets.filter(t => t.status === 'Open' || t.status === 'In Progress').length
      },
      charts: {
        dailyRevenue,
        categoryPerformance,
        topProducts
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Get Products with filters
// @route  GET /api/admin/products
const getAdminProducts = async (req, res) => {
  try {
    const { category, status, search } = req.query;
    let products = await Product.find({});

    if (category) {
      products = products.filter(p => p.category === category);
    }
    if (status) {
      products = products.filter(p => p.approvalStatus === status);
    }
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    }

    products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, count: products.length, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Add Product
// @route  POST /api/admin/products
const addAdminProduct = async (req, res) => {
  try {
    const productData = req.body;
    const discount = productData.mrp && productData.price 
      ? Math.round(((productData.mrp - productData.price) / productData.mrp) * 100) 
      : 0;

    const newProduct = await Product.create({
      ...productData,
      discount,
      approvalStatus: 'approved',
      sellerId: req.user._id || req.user.id,
      sellerName: 'ShopSphere Central Catalog'
    });

    res.status(201).json({ success: true, message: 'Product created successfully', product: newProduct });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Update Product
// @route  PUT /api/admin/products/:id
const updateAdminProduct = async (req, res) => {
  try {
    const updates = req.body;
    if (updates.mrp && updates.price) {
      updates.discount = Math.round(((updates.mrp - updates.price) / updates.mrp) * 100);
    }
    const updated = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product updated successfully', product: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const ALLOWED_APPROVAL_STATUSES = ['approved', 'rejected', 'pending'];
const ALLOWED_SELLER_STATUSES = ['approved', 'rejected', 'suspended'];

// @desc   Admin Delete Product
// @route  DELETE /api/admin/products/:id
const deleteAdminProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Approve or Reject Seller Product
// @route  PUT /api/admin/products/:id/approval
const updateProductApproval = async (req, res) => {
  try {
    const { status } = req.body; // 'approved', 'rejected', or 'pending'
    if (!ALLOWED_APPROVAL_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid approval status' });
    }
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: status },
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Notify seller
    if (product.sellerId) {
      await createNotification({
        userId: product.sellerId,
        title: `Product ${status === 'approved' ? 'Approved' : 'Rejected'}: ${product.title}`,
        message: status === 'approved' 
          ? 'Your product listing has been approved and is now live on the ShopSphere marketplace.'
          : 'Your product listing was rejected by admin moderation. Please check details and resubmit.',
        type: 'system',
        link: '/seller/products'
      });
    }

    res.json({ success: true, message: `Product ${status}`, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Inventory Update / Restock
// @route  PUT /api/admin/inventory/:id
const restockInventory = async (req, res) => {
  try {
    const { stock, reorderLevel } = req.body;
    const stockNum = Number(stock);
    if (!Number.isInteger(stockNum) || stockNum < 0) {
      return res.status(400).json({ success: false, message: 'Stock must be a non-negative integer' });
    }
    const reorderNum = reorderLevel === undefined ? 5 : Number(reorderLevel);
    if (!Number.isInteger(reorderNum) || reorderNum < 0) {
      return res.status(400).json({ success: false, message: 'Reorder level must be a non-negative integer' });
    }

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { stock: stockNum, reorderLevel: reorderNum },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Inventory updated successfully', product: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Get all Orders with filtering
// @route  GET /api/admin/orders
const getAdminOrders = async (req, res) => {
  try {
    const { status, search, paymentMethod } = req.query;
    let orders = await Order.find({});

    if (status && status !== 'all') {
      orders = orders.filter(o => o.orderStatus.toLowerCase() === status.toLowerCase());
    }
    if (paymentMethod) {
      orders = orders.filter(o => o.paymentMethod === paymentMethod);
    }
    if (search) {
      const q = search.toLowerCase();
      orders = orders.filter(o => 
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q)
      );
    }

    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, count: orders.length, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Update Order Status (triggers customer notification)
// @route  PUT /api/admin/orders/:id/status
const updateOrderStatus = async (req, res) => {
  try {
    const { status, carrier, trackingNumber, note } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const updatedTimeline = order.timeline || [];
    updatedTimeline.push({
      status,
      timestamp: new Date(),
      title: `Status Updated: ${status}`,
      description: note || `Order marked as ${status} by ShopSphere Operations.`,
      updatedBy: req.user.name
    });

    const updatePayload = {
      orderStatus: status,
      timeline: updatedTimeline
    };

    if (status === 'Delivered') {
      updatePayload.paymentStatus = 'Paid';
    }

    if (carrier || trackingNumber) {
      updatePayload.trackingInfo = {
        ...order.trackingInfo,
        carrier: carrier || order.trackingInfo.carrier,
        trackingNumber: trackingNumber || order.trackingInfo.trackingNumber,
        liveLocation: status === 'Delivered' ? 'Delivered to Customer' : 'In Transit'
      };
    }

    const updatedOrder = await Order.findByIdAndUpdate(order._id || order.id, updatePayload, { new: true });

    // Map order status to notification type
    const notifTypeMap = {
      'Packed': 'order_packed',
      'Shipped': 'order_shipped',
      'Out for Delivery': 'order_out_for_delivery',
      'Delivered': 'order_delivered',
      'Cancelled': 'order_cancelled'
    };

    // Automatically trigger notification for Customer
    await createNotification({
      userId: order.userId,
      title: `Order Update: ${order.orderNumber} is ${status} 🚚`,
      message: `Your package status has been updated to "${status}". ${carrier ? 'Courier: ' + carrier : ''}`,
      type: notifTypeMap[status] || 'system',
      link: `/orders/${order._id || order.id}`,
      metadata: { orderId: order._id || order.id, status }
    });

    res.json({ success: true, message: `Order status updated to ${status}`, order: updatedOrder });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Get Users
// @route  GET /api/admin/users
const getAdminUsers = async (req, res) => {
  try {
    const { role } = req.query;
    let users = await User.find({});
    if (role) {
      users = users.filter(u => u.role === role);
    }
    const safeUsers = users.map(u => {
      const copy = { ...u };
      delete copy.password;
      return copy;
    });
    res.json({ success: true, count: safeUsers.length, users: safeUsers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Update Seller Status
// @route  PUT /api/admin/sellers/:id/status
const updateSellerStatus = async (req, res) => {
  try {
    const { status } = req.body; // 'approved', 'rejected', 'suspended'
    if (!ALLOWED_SELLER_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid seller status' });
    }
    const user = await User.findById(req.params.id);
    if (!user || user.role !== 'seller') {
      return res.status(404).json({ success: false, message: 'Seller not found' });
    }

    const sellerProfile = {
      ...(user.sellerProfile || {}),
      status
    };

    const updated = await User.findByIdAndUpdate(user._id || user.id, { sellerProfile }, { new: true });
    res.json({ success: true, message: `Seller status updated to ${status}`, seller: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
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
};
