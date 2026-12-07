const Notification = require('../models/Notification');

// @desc   Get user notifications
// @route  GET /api/notifications
const getNotifications = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    let notifications = await Notification.find({ userId });

    notifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const unreadCount = notifications.filter(n => !n.read).length;

    res.json({
      success: true,
      unreadCount,
      count: notifications.length,
      notifications
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Mark a single notification as read
// @route  PUT /api/notifications/:id/read
const markAsRead = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const existing = await Notification.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }
    if (existing.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this notification' });
    }

    const updated = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    res.json({ success: true, notification: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Mark all user notifications as read
// @route  PUT /api/notifications/read-all
const markAllAsRead = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const notifications = await Notification.find({ userId });

    for (const notif of notifications) {
      if (!notif.read) {
        await Notification.findByIdAndUpdate(notif._id || notif.id, { read: true });
      }
    }

    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Delete a notification
// @route  DELETE /api/notifications/:id
const deleteNotification = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const existing = await Notification.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }
    if (existing.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this notification' });
    }

    await Notification.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Notification deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
};
