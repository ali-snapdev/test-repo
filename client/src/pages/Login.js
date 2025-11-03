import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import api from '../utils/api';
import './Login.css';

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError('');

      const response = await api.post('/auth/google-signin', {
        token: credentialResponse.credential,
      });

      const { token, user } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      setUser(user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError('Google Sign-in failed. Please try again.');
  };

  const handleTestLogin = (role) => {
    const testUsers = {
      client: {
        id: '507f1f77bcf86cd799439011',
        email: 'client@example.com',
        name: 'John Client',
        role: 'client',
        avatar: 'https://via.placeholder.com/40?text=JC',
      },
      support_engineer: {
        id: '507f1f77bcf86cd799439012',
        email: 'engineer@example.com',
        name: 'Sarah Engineer',
        role: 'support_engineer',
        avatar: 'https://via.placeholder.com/40?text=SE',
      },
      admin: {
        id: '507f1f77bcf86cd799439013',
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
        avatar: 'https://via.placeholder.com/40?text=AD',
      },
    };

    setLoading(true);
    setTimeout(() => {
      const user = testUsers[role];
      const token = 'test-token-' + role + '-' + Date.now();
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      setUser(user);
      navigate('/');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>📋 Support Portal</h1>
          <p>Sign in to access your tickets and resources</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="login-content">
          <div className="test-login-section">
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
              🧪 <strong>Test Logins (Development)</strong>
            </p>
            <button
              className="test-btn client-btn"
              onClick={() => handleTestLogin('client')}
              disabled={loading}
            >
              👤 Login as Client
            </button>
            <button
              className="test-btn engineer-btn"
              onClick={() => handleTestLogin('support_engineer')}
              disabled={loading}
            >
              🔧 Login as Engineer
            </button>
            <button
              className="test-btn admin-btn"
              onClick={() => handleTestLogin('admin')}
              disabled={loading}
            >
              👨‍💼 Login as Admin
            </button>
          </div>

          <div style={{ textAlign: 'center', margin: '20px 0', color: '#999' }}>
            <small>OR</small>
          </div>

          <div className="google-signin">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              text="signin_with"
              width="300"
            />
          </div>

          {loading && <div className="loading-spinner">Signing you in...</div>}
        </div>

        <div className="login-footer">
          <p>
            By signing in, you agree to our <a href="/">Terms of Service</a> and{' '}
            <a href="/">Privacy Policy</a>
          </p>
        </div>
      </div>

      <div className="login-background">
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>
      </div>
    </div>
  );
};

export default Login;
