import React, { createContext, useState, useEffect } from 'react';
import { setToken } from '../api';

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('auth');
    if (raw) {
      const obj = JSON.parse(raw);
      setUser(obj.user);
      setToken(obj.token);
    }
  }, []);

  // Changed parameter order to match Login.jsx call: login(data.user, data.token)
  function login(user, token) {
    localStorage.setItem('auth', JSON.stringify({ token, user }));
    setToken(token);
    setUser(user);
  }

  function logout() {
    localStorage.removeItem('auth');
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
