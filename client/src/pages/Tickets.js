import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import './Tickets.css';

const Tickets = ({ user }) => {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
  });
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'general',
    priority: 'medium',
  });

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [tickets, filters]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/tickets');
      setTickets(response.data);
    } catch (err) {
      setError('Failed to load tickets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = tickets;

    if (filters.status !== 'all') {
      filtered = filtered.filter((t) => t.status === filters.status);
    }

    if (filters.priority !== 'all') {
      filtered = filtered.filter((t) => t.priority === filters.priority);
    }

    setFilteredTickets(filtered);
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const response = await api.post('/tickets', formData);
      setTickets([response.data, ...tickets]);
      setSuccess('Ticket created successfully!');
      setFormData({ title: '', description: '', category: 'general', priority: 'medium' });
      setShowForm(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create ticket');
    }
  };

  const handleUpdateTicket = async (ticketId, updates) => {
    try {
      setError('');
      const response = await api.patch(`/tickets/${ticketId}`, updates);
      setTickets(tickets.map((t) => (t._id === ticketId ? response.data : t)));
      setSuccess('Ticket updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update ticket');
    }
  };

  const handleAddComment = async (ticketId) => {
    if (!newComment.trim()) return;

    try {
      setError('');
      const response = await api.post(`/tickets/${ticketId}/comments`, { text: newComment });
      setTickets(tickets.map((t) => (t._id === ticketId ? response.data : t)));
      setNewComment('');
      setSuccess('Comment added!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to add comment');
    }
  };

  if (loading) {
    return <div className="loading">Loading tickets...</div>;
  }

  return (
    <div className="tickets-container">
      <div className="tickets-header">
        <h1>Support Tickets</h1>
        {user?.role === 'client' && (
          <button
            className="btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Cancel' : '➕ Create Ticket'}
          </button>
        )}
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {showForm && user?.role === 'client' && (
        <div className="card ticket-form">
          <h2>Create New Ticket</h2>
          <form onSubmit={handleCreateTicket}>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Brief description of your issue"
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Detailed description of your issue"
                rows="5"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="general">General</option>
                  <option value="technical">Technical</option>
                  <option value="billing">Billing</option>
                  <option value="feature_request">Feature Request</option>
                </select>
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary">
              Create Ticket
            </button>
          </form>
        </div>
      )}

      <div className="filters">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        <select
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="all">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      {filteredTickets.length > 0 ? (
        <div className="tickets-list">
          {filteredTickets.map((ticket) => (
            <div key={ticket._id} className="ticket-card">
              <div className="ticket-header">
                <div>
                  <h3>{ticket.title}</h3>
                  <p className="ticket-id">{ticket.ticketId}</p>
                </div>
                <div className="ticket-badges">
                  <span className={`status ${ticket.status}`}>{ticket.status}</span>
                  <span className={`priority ${ticket.priority}`}>{ticket.priority}</span>
                </div>
              </div>

              <p className="ticket-description">{ticket.description}</p>

              {user?.role !== 'client' && (
                <div className="engineer-controls">
                  <select
                    value={ticket.status}
                    onChange={(e) => handleUpdateTicket(ticket._id, { status: e.target.value })}
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              )}

              <div className="ticket-footer">
                <small>
                  Created: {new Date(ticket.createdAt).toLocaleDateString()}
                </small>
                <button
                  className="btn-secondary"
                  onClick={() => setSelectedTicket(selectedTicket === ticket._id ? null : ticket._id)}
                >
                  {selectedTicket === ticket._id ? '▼ Hide' : '▶ Details'}
                </button>
              </div>

              {selectedTicket === ticket._id && (
                <div className="ticket-details">
                  <div className="comments-section">
                    <h4>Comments ({ticket.comments.length})</h4>
                    {ticket.comments.length > 0 ? (
                      <div className="comments-list">
                        {ticket.comments.map((comment, idx) => (
                          <div key={idx} className="comment">
                            <div className="comment-author">
                              <strong>{comment.userId?.name}</strong>
                              <small>{new Date(comment.createdAt).toLocaleString()}</small>
                            </div>
                            <p className="comment-text">{comment.text}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>No comments yet</p>
                    )}

                    <div className="add-comment">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        rows="3"
                      />
                      <button
                        className="btn-primary"
                        onClick={() => handleAddComment(ticket._id)}
                      >
                        Add Comment
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card empty-state">
          <p>No tickets found. {user?.role === 'client' && 'Create your first one!'}</p>
        </div>
      )}
    </div>
  );
};

export default Tickets;
