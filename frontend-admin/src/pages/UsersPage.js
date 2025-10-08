import React, { useState, useEffect } from 'react';
import { getAllUsers, updateUserStatus } from '../services/api';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await getAllUsers();
      setUsers(data);
    } catch (error) {
      setError('Failed to load users.');
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      // Call the API to update the status in the backend
      await updateUserStatus(userId, newStatus);

      // Update the user's status in the local state to instantly reflect the change
      setUsers(users.map(user => 
        user._id === userId ? { ...user, status: newStatus } : user
      ));
    } catch (error) {
      setError('Failed to update user status.');
      console.error('Update status error:', error);
    }
  };

  return (
    <div>
      <h1 className="page-title">Manage All Users</h1>
      {error && <p className="error-message">{error}</p>}
      <div className="card">
        {loading ? <p>Loading users...</p> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`status-badge status-${user.status}`}>{user.status}</span>
                  </td>
                  <td>
                    {/* Conditionally render buttons based on user status */}
                    {user.status === 'pending' && (
                      <button onClick={() => handleStatusChange(user._id, 'active')} className="btn-sm btn-approve">
                        Approve
                      </button>
                    )}
                    {user.status === 'active' && user.role !== 'admin' && (
                      <button onClick={() => handleStatusChange(user._id, 'inactive')} className="btn-sm btn-deactivate">
                        Deactivate
                      </button>
                    )}
                    {user.status === 'inactive' && (
                      <button onClick={() => handleStatusChange(user._id, 'active')} className="btn-sm btn-activate">
                        Activate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UsersPage;