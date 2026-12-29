import React from 'react';
import { useState, useEffect } from 'react';
import '../../../style.css';

export default function Newcollections() {
  const [newC, setNewc] = useState([]);

  useEffect(() => {
    fetch('/api/newcollections/')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setNewc(data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="nc-page">
      <h1>New Collections</h1>
      <div className="nc-grid">
        {newC.map((item) => (
          <div className="nc-box" key={item.name}>
            <div className="nc-icon">{item.icon}</div>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}