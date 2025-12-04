import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { apiService } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLogin) {
      if (!formData.username || !formData.password) {
        toast.error('Please fill in all fields');
        return;
      }
    } else {
      if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
        toast.error('Please fill in all fields');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }
    }

    setLoading(true);
    
    try {
      if (isLogin) {
        // Login
        const response = await apiService.login({
          username: formData.username,
          password: formData.password
        });
        
        login(response);
        toast.success('Welcome back to the realm!');
        navigate('/');
      } else {
        // Register
        const response = await apiService.register({
          username: formData.username,
          email: formData.email,
          password: formData.password
        });
        
        login(response);
        toast.success('Account created! Welcome to CipherMuse!');
        navigate('/');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message || 'Authentication failed';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
  };

  const backgroundStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/assets/login.png)`
  };

  return (
    <div className="login-page-halloween" style={backgroundStyle}>
      <motion.div 
        className="login-form-container"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 15,
          delay: 0.3
        }}
      >
        <form onSubmit={handleSubmit} className="login-form-halloween">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="form-group-halloween">
                <label className="form-label-halloween">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 9C11.0711 9 12.75 7.32107 12.75 5.25C12.75 3.17893 11.0711 1.5 9 1.5C6.92893 1.5 5.25 3.17893 5.25 5.25C5.25 7.32107 6.92893 9 9 9Z" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M15.75 16.5C15.75 13.0482 12.7279 10.5 9 10.5C5.27208 10.5 2.25 13.0482 2.25 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  USERNAME
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="form-input-halloween"
                  placeholder="Enter your username"
                  required
                  disabled={loading}
                />
              </div>

              {!isLogin && (
                <div className="form-group-halloween">
                  <label className="form-label-halloween">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M3 5.25L9 1.5L15 5.25V13.5C15 14.0967 14.7629 14.669 14.341 15.091C13.919 15.5129 13.3467 15.75 12.75 15.75H5.25C4.65326 15.75 4.08097 15.5129 3.65901 15.091C3.23705 14.669 3 14.0967 3 13.5V5.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6.75 15.75V9H11.25V15.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input-halloween"
                    placeholder="Enter your email"
                    required={!isLogin}
                    disabled={loading}
                  />
                </div>
              )}

              <div className="form-group-halloween">
                <label className="form-label-halloween">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="4.5" y="8.25" width="9" height="7.5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M6.75 8.25V5.25C6.75 3.59315 8.09315 2.25 9.75 2.25C11.4069 2.25 12.75 3.59315 12.75 5.25V8.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="9" cy="12" r="1" fill="currentColor"/>
                  </svg>
                  PASSWORD
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input-halloween"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
              </div>

              {!isLogin && (
                <div className="form-group-halloween">
                  <label className="form-label-halloween">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <rect x="4.5" y="8.25" width="9" height="7.5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M6.75 8.25V5.25C6.75 3.59315 8.09315 2.25 9.75 2.25C11.4069 2.25 12.75 3.59315 12.75 5.25V8.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <circle cx="9" cy="12" r="1" fill="currentColor"/>
                    </svg>
                    CONFIRM PASSWORD
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="form-input-halloween"
                    placeholder="Confirm your password"
                    required={!isLogin}
                    disabled={loading}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <motion.button 
            type="submit" 
            className="btn-submit-halloween"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? (
              <div className="spinner-halloween"></div>
            ) : (
              <span className="btn-text">{isLogin ? 'Login' : 'Create Account'}</span>
            )}
          </motion.button>

          <div className="form-footer-halloween">
            <button 
              type="button"
              className="toggle-mode-btn"
              onClick={toggleMode}
              disabled={loading}
            >
              {isLogin ? 'Forget Password? • Create Account' : 'Already have an account? • Login'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
