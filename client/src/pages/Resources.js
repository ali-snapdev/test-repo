import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import './Resources.css';

const Resources = ({ user }) => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredResources, setFilteredResources] = useState([]);
  const [selectedResource, setSelectedResource] = useState(null);
  const [userLikes, setUserLikes] = useState(new Set());
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: 'troubleshooting',
    tags: '',
    visibility: 'public',
  });

  useEffect(() => {
    fetchResources();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [resources, searchQuery, selectedCategory]);

  const fetchResources = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/resources');
      setResources(response.data);
      
      const likedIds = new Set();
      response.data.forEach((resource) => {
        if (resource.likes.some((like) => typeof like === 'object' ? like._id === user?.id : like === user?.id)) {
          likedIds.add(resource._id);
        }
      });
      setUserLikes(likedIds);
    } catch (err) {
      setError('Failed to load resources');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = resources;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((r) => r.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredResources(filtered);
  };

  const handleCreateResource = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map((tag) => tag.trim()),
      };
      const response = await api.post('/resources', payload);
      setResources([response.data, ...resources]);
      setSuccess('Resource created successfully!');
      setFormData({
        title: '',
        description: '',
        content: '',
        category: 'troubleshooting',
        tags: '',
        visibility: 'public',
      });
      setShowForm(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create resource');
    }
  };

  const handleLikeResource = async (resourceId) => {
    try {
      const response = await api.post(`/resources/${resourceId}/like`);
      setResources(
        resources.map((r) =>
          r._id === resourceId ? { ...r, likes: response.data.likes } : r
        )
      );

      const newLikes = new Set(userLikes);
      if (newLikes.has(resourceId)) {
        newLikes.delete(resourceId);
      } else {
        newLikes.add(resourceId);
      }
      setUserLikes(newLikes);
    } catch (err) {
      console.error('Failed to like resource');
    }
  };

  if (loading) {
    return <div className="loading">Loading resources...</div>;
  }

  return (
    <div className="resources-container">
      <div className="resources-header">
        <h1>📚 Knowledge Base & Resources</h1>
        {user?.role !== 'client' && (
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '➕ Create Resource'}
          </button>
        )}
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {showForm && user?.role !== 'client' && (
        <div className="card resource-form">
          <h2>Create New Resource</h2>
          <form onSubmit={handleCreateResource}>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Resource title"
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description"
                required
              />
            </div>

            <div className="form-group">
              <label>Content *</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Detailed content"
                rows="6"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="troubleshooting">Troubleshooting</option>
                  <option value="how-to">How-To</option>
                  <option value="guide">Guide</option>
                  <option value="faq">FAQ</option>
                  <option value="best-practices">Best Practices</option>
                </select>
              </div>

              <div className="form-group">
                <label>Visibility</label>
                <select
                  value={formData.visibility}
                  onChange={(e) => setFormData({ ...formData, visibility: e.target.value })}
                >
                  <option value="public">Public</option>
                  <option value="internal">Internal (Engineers Only)</option>
                  <option value="private">Private</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Tags (comma-separated)</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="tag1, tag2, tag3"
              />
            </div>

            <button type="submit" className="btn-primary">
              Create Resource
            </button>
          </form>
        </div>
      )}

      <div className="resources-search">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="category-filter">
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="troubleshooting">Troubleshooting</option>
            <option value="how-to">How-To</option>
            <option value="guide">Guide</option>
            <option value="faq">FAQ</option>
            <option value="best-practices">Best Practices</option>
          </select>
        </div>
      </div>

      {filteredResources.length > 0 ? (
        <div className="resources-grid">
          {filteredResources.map((resource) => (
            <div key={resource._id} className="resource-card">
              <div className="resource-header">
                <h3>{resource.title}</h3>
                <span className="category-badge">{resource.category}</span>
              </div>

              <p className="resource-description">{resource.description}</p>

              {resource.tags.length > 0 && (
                <div className="tags">
                  {resource.tags.map((tag, idx) => (
                    <span key={idx} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="resource-footer">
                <div className="resource-stats">
                  <span>👁️ {resource.views}</span>
                  <button
                    className={`like-btn ${userLikes.has(resource._id) ? 'liked' : ''}`}
                    onClick={() => handleLikeResource(resource._id)}
                  >
                    ❤️ {resource.likes.length}
                  </button>
                </div>

                <button
                  className="btn-secondary"
                  onClick={() =>
                    setSelectedResource(selectedResource === resource._id ? null : resource._id)
                  }
                >
                  {selectedResource === resource._id ? '▼ Hide' : '▶ View'}
                </button>
              </div>

              {selectedResource === resource._id && (
                <div className="resource-details">
                  <div className="resource-content">{resource.content}</div>
                  <div className="resource-meta">
                    <p>
                      <strong>Author:</strong> {resource.author?.name}
                    </p>
                    <p>
                      <strong>Created:</strong> {new Date(resource.createdAt).toLocaleDateString()}
                    </p>
                    {resource.visibility !== 'public' && (
                      <p>
                        <strong>Visibility:</strong> {resource.visibility}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card empty-state">
          <p>
            {searchQuery || selectedCategory !== 'all'
              ? 'No resources match your search.'
              : 'No resources available yet.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Resources;
