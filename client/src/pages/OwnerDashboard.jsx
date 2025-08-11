import React, { useEffect, useState } from 'react';
import API from '../api';

export default function OwnerDashboard(){
  const [stores, setStores] = useState([]);
  useEffect(()=>{ API.get('/owner/stores').then(r=>setStores(r.data.data)).catch(()=>{}); },[]);
  return (
    <div>
      <h2>Owner</h2>
      {stores.map(s=> <div key={s.id}><h3>{s.name}</h3><p>{s.address}</p></div>)}
    </div>
  );
}
