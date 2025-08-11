import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [err, setErr] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      await API.post('/auth/signup', form);
      nav('/login');
    }catch(e){ setErr(e.response?.data?.message || 'Failed'); }
  }

  return (
    <form onSubmit={submit}>
      <h2>Signup</h2>
      <input placeholder="Name (20-60)" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      <input placeholder="Address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
      <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
      <button>Signup</button>
      {err && <p>{err}</p>}
    </form>
  );
}
