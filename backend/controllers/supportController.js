const SupportTicket = require('../models/SupportTicket');
const { createNotification } = require('../services/notificationService');

const FAQ_LIST = [
  {
    category: 'Orders & Tracking',
    q: 'How do I track my ShopSphere order?',
    a: 'You can track your order in real-time by going to My Orders, clicking on your active order, and viewing the visual 6-stage delivery timeline with live courier status.'
  },
  {
    category: 'Orders & Tracking',
    q: 'Can I cancel an order after placing it?',
    a: 'Yes, you can cancel any order directly from the Order Details page as long as it has not been marked as Shipped. Once cancelled, any prepaid payment will be automatically refunded.'
  },
  {
    category: 'Payments & Offers',
    q: 'What payment methods are supported on ShopSphere?',
    a: 'We support Cash on Delivery (COD), UPI (Google Pay, PhonePe, Paytm, BHIM with interactive QR Code), all major Credit & Debit Cards (Visa, MasterCard, RuPay), and Net Banking.'
  },
  {
    category: 'Returns & Refunds',
    q: 'What is the ShopSphere return and replacement policy?',
    a: 'ShopSphere offers a 7-day hassle-free return and replacement policy on all eligible fashion, jewellery, and footwear items if you experience size, fit, quality, or defect issues.'
  },
  {
    category: 'Coupons',
    q: 'How do I apply a discount coupon code?',
    a: 'Navigate to your Cart, locate the "Have a Coupon Code?" box, enter codes like WELCOME10, FASHION15, or SAVE20, and click Apply to instantly receive the discount.'
  }
];

// @desc   Get FAQs
// @route  GET /api/support/faq
const getFAQs = async (req, res) => {
  res.json({ success: true, faqs: FAQ_LIST });
};

// @desc   Create support ticket
// @route  POST /api/support/tickets
const createTicket = async (req, res) => {
  try {
    const { subject, category, priority = 'Medium', orderId = '', message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({ success: false, message: 'Please provide subject and message' });
    }

    const ticketNumber = 'TCK-' + Math.floor(100000 + Math.random() * 900000);
    const newTicket = await SupportTicket.create({
      ticketNumber,
      userId: req.user._id || req.user.id,
      customerName: req.user.name,
      customerEmail: req.user.email,
      orderId,
      subject,
      category,
      priority,
      status: 'Open',
      messages: [{
        senderId: req.user._id || req.user.id,
        senderName: req.user.name,
        senderRole: 'customer',
        message,
        sentAt: new Date()
      }]
    });

    res.status(201).json({
      success: true,
      message: 'Support ticket submitted successfully. Our care team will respond shortly.',
      ticket: newTicket
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get user's tickets
// @route  GET /api/support/tickets/my
const getMyTickets = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    let tickets = await SupportTicket.find({ userId });
    tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, count: tickets.length, tickets });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Admin Get all tickets
// @route  GET /api/support/tickets/all
const getAllTickets = async (req, res) => {
  try {
    let tickets = await SupportTicket.find({});
    tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, count: tickets.length, tickets });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Reply to ticket (Customer or Admin)
// @route  POST /api/support/tickets/:id/reply
const replyToTicket = async (req, res) => {
  try {
    const { message, status } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    const isCustomer = req.user.role === 'customer';
    const messages = ticket.messages || [];

    messages.push({
      senderId: req.user._id || req.user.id,
      senderName: req.user.name,
      senderRole: isCustomer ? 'customer' : 'admin',
      message,
      sentAt: new Date()
    });

    const updatePayload = {
      messages,
      status: status || (isCustomer ? 'Open' : 'Waiting for Customer')
    };

    const updated = await SupportTicket.findByIdAndUpdate(ticket._id || ticket.id, updatePayload, { new: true });

    // If Admin replied, notify the customer
    if (!isCustomer) {
      await createNotification({
        userId: ticket.userId,
        title: `Reply on Ticket #${ticket.ticketNumber} 💬`,
        message: `Support Agent ${req.user.name}: "${message.substring(0, 80)}..."`,
        type: 'support_reply',
        link: '/profile?tab=support'
      });
    }

    res.json({ success: true, message: 'Reply posted successfully', ticket: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getFAQs,
  createTicket,
  getMyTickets,
  getAllTickets,
  replyToTicket
};
