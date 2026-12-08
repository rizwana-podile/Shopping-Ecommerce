const Notification = require('../models/Notification');

const ALLOWED_TYPES = new Set(['system', 'order', 'promo', 'account', 'support', 'payment', 'delivery']);

function normalizeNotificationPayload({
  userId,
  title,
  message,
  type = 'system',
  link = '',
  metadata = {}
} = {}) {
  const normalizedUserId = userId ? String(userId).trim() : '';
  const normalizedTitle = typeof title === 'string' ? title.trim().slice(0, 140) : '';
  const normalizedMessage = typeof message === 'string' ? message.trim().slice(0, 500) : '';
  const normalizedType = typeof type === 'string' && ALLOWED_TYPES.has(type.trim().toLowerCase())
    ? type.trim().toLowerCase()
    : 'system';
  const normalizedLink = typeof link === 'string' ? link.trim().slice(0, 300) : '';
  const normalizedMeta = metadata && typeof metadata === 'object' && !Array.isArray(metadata)
    ? metadata
    : {};

  if (!normalizedUserId || !normalizedTitle || !normalizedMessage) {
    return null;
  }

  return {
    userId: normalizedUserId,
    title: normalizedTitle,
    message: normalizedMessage,
    type: normalizedType,
    link: normalizedLink,
    read: false,
    metadata: normalizedMeta
  };
}

const createNotification = async (input) => {
  try {
    const payload = normalizeNotificationPayload(input);
    if (!payload) return null;

    const notification = await Notification.create({
      ...payload,
      createdAt: new Date()
    });
    return notification;
  } catch (err) {
    console.error('[NotificationService] Error creating notification:', err.message);
    return null;
  }
};

module.exports = {
  createNotification,
  normalizeNotificationPayload,
  ALLOWED_TYPES
};
