import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        Vestido Admin
      </div>
      <div className="sidebar-profile">
        <p>Signed in as,</p>
        <h4>{user?.name}</h4>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/orders">Orders</NavLink>
      </nav>
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </aside>
  );
};

export default Sidebar;