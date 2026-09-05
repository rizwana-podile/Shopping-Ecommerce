const mongoose = require('mongoose');
const { createModel } = require('./dataAdapter');

const supportTicketSchema = new mongoose.Schema({
  ticketNumber: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  orderId: { type: String, default: '' },
  subject: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Order Issue', 'Payment & Refund', 'Return & Replacement', 'Delivery Delay', 'Product Query', 'Other'], 
    default: 'Order Issue' 
  },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High', 'Urgent'], 
    default: 'Medium' 
  },
  status: { 
    type: String, 
    enum: ['Open', 'In Progress', 'Waiting for Customer', 'Resolved', 'Closed'], 
    default: 'Open' 
  },
  messages: [{
    senderId: String,
    senderName: String,
    senderRole: { type: String, enum: ['customer', 'admin', 'support'], default: 'customer' },
    message: String,
    sentAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const MongooseSupportTicket = mongoose.models.SupportTicket || mongoose.model('SupportTicket', supportTicketSchema);
const SupportTicketModel = createModel('tickets', MongooseSupportTicket);

module.exports = SupportTicketModel;
