import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalTickets: 0,
    openTickets: 0,
    totalResources: 0,
  });
  const [recentTickets, setRecentTickets] = useState([]);
  const [recentResources, setRecentResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [ticketsRes, resourcesRes] = await Promise.all([
        api.get('/tickets'),
        api.get('/resources'),
      ]);

      const tickets = ticketsRes.data;
      const resources = resourcesRes.data;

      setStats({
        totalTickets: tickets.length,
        openTickets: tickets.filter((t) => t.status === 'open').length,
        totalResources: resources.length,
      });

      setRecentTickets(tickets.slice(0, 5));
      setRecentResources(resources.slice(0, 5));
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}! 👋</h1>
        <p>Here's your support portal overview</p>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-info">
            <h3>Total Tickets</h3>
            <p className="stat-value">{stats.totalTickets}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>Open Tickets</h3>
            <p className="stat-value">{stats.openTickets}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-info">
            <h3>Resources</h3>
            <p className="stat-value">{stats.totalResources}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div className="stat-info">
            <h3>Your Role</h3>
            <p className="stat-value">{user?.role}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Tickets</h2>
            <Link to="/tickets" className="view-all-link">
              View All →
            </Link>
          </div>

          {recentTickets.length > 0 ? (
            <div className="tickets-list">
              {recentTickets.map((ticket) => (
                <div key={ticket._id} className="ticket-item">
                  <div className="ticket-info">
                    <p className="ticket-id">{ticket.ticketId}</p>
                    <p className="ticket-title">{ticket.title}</p>
                  </div>
                  <div className="ticket-meta">
                    <span className={`status ${ticket.status}`}>{ticket.status}</span>
                    <span className={`priority ${ticket.priority}`}>{ticket.priority}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No tickets yet. Create your first one!</p>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Resources</h2>
            <Link to="/resources" className="view-all-link">
              View All →
            </Link>
          </div>

          {recentResources.length > 0 ? (
            <div className="resources-list">
              {recentResources.map((resource) => (
                <div key={resource._id} className="resource-item">
                  <div className="resource-info">
                    <p className="resource-title">{resource.title}</p>
                    <p className="resource-category">{resource.category}</p>
                  </div>
                  <div className="resource-meta">
                    <span className="views">👁️ {resource.views}</span>
                    <span className="likes">❤️ {resource.likes.length}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No resources available yet.</p>
          )}
        </div>
      </div>

      {user?.role !== 'client' && (
        <div className="dashboard-section quick-actions">
          <h2>Engineer Actions</h2>
          <div className="actions-grid">
            <Link to="/resources" className="action-button">
              ➕ Create Resource
            </Link>
            <Link to="/tickets" className="action-button">
              🎯 Manage Tickets
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
