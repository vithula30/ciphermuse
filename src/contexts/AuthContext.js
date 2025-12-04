import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const auth = localStorage.getItem('isAuthenticated');
      const user = localStorage.getItem('username');
      const userEmail = localStorage.getItem('userEmail');
      
      setIsAuthenticated(!!auth);
      setUsername(user || '');
      setEmail(userEmail || '');
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = (userData) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('username', userData.username);
    localStorage.setItem('userEmail', userData.email);
    
    setIsAuthenticated(true);
    setUsername(userData.username);
    setEmail(userData.email);
  };

  const logout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    localStorage.removeItem('userEmail');
    
    setIsAuthenticated(false);
    setUsername('');
    setEmail('');
  };

  const value = {
    isAuthenticated,
    username,
    email,
    loading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};