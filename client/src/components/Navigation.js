import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navigation.css';

const Navigation = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📋 Support Portal
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/tickets" className="nav-link">
              Tickets
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/resources" className="nav-link">
              Resources
            </Link>
          </li>
        </ul>

        <div className="nav-user">
          <img src={user?.avatar || 'https://via.placeholder.com/40'} alt="avatar" />
          <span className="user-name">{user?.name}</span>
          <span className="user-role">{user?.role}</span>
          <button className="nav-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
