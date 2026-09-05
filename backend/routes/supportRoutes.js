const express = require('express');
const router = express.Router();
const {
  getFAQs,
  createTicket,
  getMyTickets,
  getAllTickets,
  replyToTicket
} = require('../controllers/supportController');
const { protect, authorize } = require('../middleware/auth');

router.get('/faq', getFAQs);

router.post('/tickets', protect, createTicket);
router.get('/tickets/my', protect, getMyTickets);
router.get('/tickets/all', protect, authorize('admin'), getAllTickets);
router.post('/tickets/:id/reply', protect, replyToTicket);

module.exports = router;
