const Notification = require('../models/Notification');

const createNotification = async ({
  userId,
  title,
  message,
  type = 'system',
  link = '',
  metadata = {}
}) => {
  try {
    if (!userId) return null;
    const notification = await Notification.create({
      userId: String(userId),
      title,
      message,
      type,
      link,
      read: false,
      metadata,
      createdAt: new Date()
    });
    return notification;
  } catch (err) {
    console.error('[NotificationService] Error creating notification:', err.message);
    return null;
  }
};

module.exports = {
  createNotification
};
