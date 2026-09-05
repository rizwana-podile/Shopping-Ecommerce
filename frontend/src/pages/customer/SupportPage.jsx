import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  MessageSquare, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const SupportPage = () => {
  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();

  const [faqs, setFaqs] = useState([]);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const [tickets, setTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(false);

  // Ticket creation form
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Order Issue');
  const [priority, setPriority] = useState('Medium');
  const [orderId, setOrderId] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Active ticket reply
  const [replyText, setReplyText] = useState({});

  useEffect(() => {
    // Fetch FAQs
    fetch('/api/support/faq')
      .then(res => res.json())
      .then(data => {
        if (data.success) setFaqs(data.faqs || []);
      })
      .catch(console.error);

    // Fetch user tickets if authenticated
    if (isAuthenticated) {
      fetchTickets();
    }
  }, [isAuthenticated]);

  const fetchTickets = async () => {
    setLoadingTickets(true);
    try {
      const res = await fetch('/api/support/tickets/my', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}` }
      });
      const data = await res.json();
      if (data.success) {
        setTickets(data.tickets || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingTickets(false);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      addToast('Please fill all required fields', 'warning');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/support/tickets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({ subject, category, priority, orderId, message })
      });
      const data = await res.json();
      if (data.success) {
        setTickets(prev => [data.ticket, ...prev]);
        setShowTicketModal(false);
        setSubject('');
        setMessage('');
        addToast('Support ticket submitted successfully! A support agent will respond shortly.', 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReplyTicket = async (ticketId) => {
    const text = replyText[ticketId];
    if (!text || !text.trim()) return;

    try {
      const res = await fetch(`/api/support/tickets/${ticketId}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('shopsphere_token')}`
        },
        body: JSON.stringify({ message: text.trim() })
      });
      const data = await res.json();
      if (data.success) {
        setTickets(prev => prev.map(t => (t._id || t.id) === ticketId ? data.ticket : t));
        setReplyText({ ...replyText, [ticketId]: '' });
        addToast('Message posted', 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          How can we help you today?
        </h1>
        <p className="text-xs text-slate-500">
          Search frequently asked questions or submit an inquiry ticket to our dedicated 24x7 customer care team.
        </p>
      </div>

      {/* Ticket CTA banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-2xl shadow-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold">Have an issue with an existing order or payment?</h2>
          <p className="text-xs text-blue-100 mt-1">Our support specialists typically respond within a few hours.</p>
        </div>
        {isAuthenticated ? (
          <button
            onClick={() => setShowTicketModal(true)}
            className="bg-white text-blue-700 hover:bg-amber-300 hover:text-slate-900 px-5 py-2.5 rounded-xl font-bold text-xs transition shadow flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Open Support Ticket</span>
          </button>
        ) : (
          <span className="text-xs font-semibold bg-white/20 px-3 py-1.5 rounded-lg">
            Please log in to submit a ticket
          </span>
        )}
      </div>

      {/* TICKET HISTORY (If Logged In) */}
      {isAuthenticated && (
        <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200 space-y-4">
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            <span>My Support Tickets ({tickets.length})</span>
          </h2>

          {loadingTickets ? (
            <p className="text-xs text-slate-400 py-4 text-center">Loading tickets...</p>
          ) : tickets.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">No tickets submitted. We're here if you need anything!</p>
          ) : (
            <div className="space-y-4">
              {tickets.map(ticket => {
                const ticketId = ticket._id || ticket.id;
                return (
                  <div key={ticketId} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-blue-600">{ticket.ticketNumber}</span>
                        <span className="font-bold text-slate-900 text-sm">{ticket.subject}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">
                          {ticket.category}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          ticket.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ticket.status}
                        </span>
                      </div>
                    </div>

                    {/* Messages Thread */}
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {ticket.messages?.map((m, idx) => (
                        <div
                          key={idx}
                          className={`p-2.5 rounded-lg max-w-lg ${
                            m.senderRole === 'admin'
                              ? 'bg-blue-100 text-blue-900 ml-auto'
                              : 'bg-white border text-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold mb-1">
                            <span>{m.senderName} ({m.senderRole})</span>
                            <span>{new Date(m.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <p className="leading-relaxed">{m.message}</p>
                        </div>
                      ))}
                    </div>

                    {/* Reply box */}
                    {ticket.status !== 'Closed' && (
                      <div className="flex items-center space-x-2 pt-2 border-t">
                        <input
                          type="text"
                          placeholder="Type your message to support..."
                          value={replyText[ticketId] || ''}
                          onChange={e => setReplyText({ ...replyText, [ticketId]: e.target.value })}
                          className="flex-1 p-2 text-xs border rounded-lg bg-white"
                        />
                        <button
                          onClick={() => handleReplyTicket(ticketId)}
                          className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* FAQ ACCORDION SECTION */}
      <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-200 space-y-4">
        <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">
          Frequently Asked Questions (FAQ)
        </h2>
        <div className="divide-y divide-slate-100">
          {faqs.map((faq, idx) => (
            <div key={idx} className="py-3.5">
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left text-xs font-bold text-slate-900 hover:text-blue-600 transition"
              >
                <span className="pr-4">{faq.q}</span>
                {openFaqIndex === idx ? (
                  <ChevronUp className="w-4 h-4 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                )}
              </button>
              {openFaqIndex === idx && (
                <p className="mt-2 text-xs text-slate-600 leading-relaxed pl-2 border-l-2 border-blue-600">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CREATE TICKET MODAL */}
      {showTicketModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateTicket} className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-3 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b pb-2">Submit Support Inquiry</h3>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Subject / Issue Summary *</label>
              <input
                type="text"
                required
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="e.g. Size exchange for Kurti order"
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full p-2 border rounded-lg bg-slate-50"
                >
                  <option value="Order Issue">Order Issue</option>
                  <option value="Payment & Refund">Payment & Refund</option>
                  <option value="Return & Replacement">Return & Replacement</option>
                  <option value="Delivery Delay">Delivery Delay</option>
                  <option value="Product Query">Product Query</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={e => setPriority(e.target.value)}
                  className="w-full p-2 border rounded-lg bg-slate-50"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Order ID (Optional)</label>
              <input
                type="text"
                value={orderId}
                onChange={e => setOrderId(e.target.value)}
                placeholder="e.g. ORD-192842"
                className="w-full p-2 border rounded-lg font-mono"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Detailed Message *</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Describe your query in detail..."
                className="w-full p-2 border rounded-lg"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t">
              <button
                type="button"
                onClick={() => setShowTicketModal(false)}
                className="px-4 py-2 bg-slate-100 rounded-lg font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow"
              >
                {submitting ? 'Submitting...' : 'Submit Ticket'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SupportPage;
