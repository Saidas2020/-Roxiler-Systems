import React, { useState, useContext } from 'react';
import API from '../api';
import { setToken } from '../api'; // add this
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const { data } = await API.post('/auth/login', { email, password });
      // Store token in axios & localStorage
      setToken(data.token); // ✅ ensures future requests are authenticated
      login(data.user, data.token);
      nav('/stores');
      localStorage.setItem('token', data.token);
    }catch(e){ setErr(e.response?.data?.message || 'Login failed'); }
  }

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button>Login</button>
      {err && <p>{err}</p>}
    </form>
  );
}
