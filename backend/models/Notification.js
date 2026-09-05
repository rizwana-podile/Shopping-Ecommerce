const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const notificationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { 
    type: String, 
    enum: [
      'order_placed',
      'payment_success',
      'payment_failed',
      'order_packed',
      'order_shipped',
      'order_out_for_delivery',
      'order_delivered',
      'order_cancelled',
      'return_approved',
      'refund_processed',
      'price_drop',
      'back_in_stock',
      'coupon_available',
      'welcome',
      'support_reply',
      'system'
    ], 
    default: 'system' 
  },
  link: { type: String, default: '' },
  read: { type: Boolean, default: false },
  metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  createdAt: { type: Date, default: Date.now }
});

const MongooseNotification = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
const NotificationModel = createModel('notifications', MongooseNotification);

module.exports = NotificationModel;
