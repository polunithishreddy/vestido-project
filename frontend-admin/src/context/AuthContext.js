import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('adminInfo');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData) => {
    if (userData.role === 'admin') {
      localStorage.setItem('adminInfo', JSON.stringify(userData));
      setUser(userData);
      return true;
    }
    return false; // Not an admin
  };

  const logout = () => {
    localStorage.removeItem('adminInfo');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};