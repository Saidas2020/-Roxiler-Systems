import React from 'react';

export default function RatingStars({ value=0, onChange }){
  return (
    <div>
      {[1,2,3,4,5].map(i=> (
        <button key={i} onClick={()=>onChange(i)} style={{ fontWeight: value===i?700:400 }}>{i}★</button>
      ))}
    </div>
  );
}
