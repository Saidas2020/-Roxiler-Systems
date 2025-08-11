import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import StoreList from './pages/StoreList';
import AdminDashboard from './pages/AdminDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import AuthProvider from './contexts/AuthContext';

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav><Link to="/stores">Stores</Link> | <Link to="/">Login</Link> | <Link to="/signup">Signup</Link></nav>
        <Routes>
          <Route path="/signup" element={<Signup/>} />
          <Route path="/" element={<Login/>} />
          <Route path="/stores" element={<StoreList/>} />
          <Route path="/admin" element={<AdminDashboard/>} />
          <Route path="/owner" element={<OwnerDashboard/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
