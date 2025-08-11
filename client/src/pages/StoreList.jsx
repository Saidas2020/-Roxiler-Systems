import React, { useEffect, useState, useContext } from 'react';
import API from '../api';

import { AuthContext } from '../contexts/AuthContext';
import RatingStars from '../components/RatingStars';

export default function StoreList(){
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(()=>{ fetchStores(); }, []);

  async function fetchStores(){
    try {
      const r = await API.get('/stores', { params: { q } });
      setStores(r.data.data);
    } catch (err) {
      console.error(err);
      setStores([]);
    }
  }

  async function submitRating(storeId, value){
    try{
      await API.post(`/stores/${storeId}/ratings`, { rating: value, comment: '' });
      fetchStores();
    }catch(e){ console.error(e); }
  }

  return (
    <div>
      <h2>Stores</h2>
      <input placeholder="search..." value={q} onChange={e=>setQ(e.target.value)} />
      <button onClick={fetchStores}>Search</button>
      <div>
        {stores.map(s=> (
          <div key={s.id} style={{ border: '1px solid #ddd', padding: 8, margin: 8 }}>
            <h3>{s.name}</h3>
            <p>{s.address}</p>
            <p>Avg: {s.avg_rating}</p>
            <p>Your rating: {s.my_rating || '—'}</p>
            <RatingStars value={s.my_rating||0} onChange={(v)=> submitRating(s.id, v)} />
          </div>
        ))}
      </div>
    </div>
  );
}
