import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { signInWithGoogle as firebaseGoogleLogin } from '../firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [animatedBg, setAnimatedBg] = useState(localStorage.getItem('animatedBg') === 'true');

  useEffect(() => {
    const initializeAuth = () => {
      const storedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      
      let initialUser = null;
      if (storedUser && token) {
        try {
          initialUser = JSON.parse(storedUser);
        } catch (e) {
          localStorage.removeItem('user');
          localStorage.removeItem('token');
        }
      }
      
      setUser(initialUser);
      setLoading(false);
    };

    initializeAuth();
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  const toggleAnimatedBg = () => {
    setAnimatedBg(prev => {
      const next = !prev;
      localStorage.setItem('animatedBg', next ? 'true' : 'false');
      return next;
    });
  };

  const loginWithGoogle = async () => {
    try {
      const result = await firebaseGoogleLogin();
      const user = result.user;
      const idToken = await user.getIdToken();
      
      // Send token to backend to create/get user
      const response = await api.post('/google-login', { idToken });
      const { token, user: userData } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return response.data;
    } catch (error) {
      console.error('Google login error:', error);
      throw error.response?.data?.message || 'Google login failed';
    }
  };

  const login = async (email, password) => {
    // Demo mode bypass for preview
    if (email === 'demo@greentracker.com' && password === 'demo123') {
      const demoUser = {
        id: 'demo-user-id',
        name: 'Demo Warrior',
        email: 'demo@greentracker.com',
        ecoPoints: 450
      };
      localStorage.setItem('token', 'mock-token-123');
      localStorage.setItem('user', JSON.stringify(demoUser));
      setUser(demoUser);
      return { user: demoUser, token: 'mock-token-123' };
    }

    try {
      const response = await api.post('/login', { email, password });
      const { token, user: userData } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Login failed';
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/register', { name, email, password });
      const { token, user: userData } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Registration failed';
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateProfile = async (formData) => {
    try {
      const response = await api.put('/update-profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const updatedUser = response.data.user;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Update failed';
    }
  };

  const updateUser = (updatedData) => {
    if (user) {
      const updatedUser = { ...user, ...updatedData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const updateUserPoints = (newPoints, additionalData = {}) => {
    if (user) {
      const updatedUser = { ...user, ecoPoints: newPoints, ...additionalData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const addPoints = (pointsToAdd) => {
    if (user) {
      const updatedUser = { ...user, ecoPoints: (user.ecoPoints || 0) + parseInt(pointsToAdd) };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, register, logout, updateProfile, loading, updateUser, updateUserPoints, addPoints, theme, toggleTheme, animatedBg, toggleAnimatedBg }}>
      {loading ? (
        <div className="min-h-screen bg-sky-50 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
