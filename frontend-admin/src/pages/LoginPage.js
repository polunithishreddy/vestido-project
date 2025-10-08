import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// We import 'login' and rename it to 'apiLogin' to avoid conflicts
import { login as apiLogin } from '../services/api';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  // This 'login' function is from our AuthContext
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // **THE FIX IS HERE:** We must call 'apiLogin', not 'login'
      const { data } = await apiLogin({ email, password });
      const isLoggedIn = login(data); // This is the context login

      if (isLoggedIn) {
        navigate('/');
      } else {
        setError('Access denied. Only admins can log in here.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    }
  };

  return (
    <div className="login-layout">
      <div className="login-box">
        <h1 className="login-title">Vestido Admin Panel</h1>
        <p>Sign in to manage the platform</p>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn">Sign In</button>
        </form>
      </div>
    </div>
  );
};
export default LoginPage;