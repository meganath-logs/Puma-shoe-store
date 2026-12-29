import React from 'react';
import brand from '../../logo2.jpg';
import'../../../style.css'


 const items = [
  { name: 'Running Shoes', price: 2999, icon: '👟' },
  { name: 'Sneakers', price: 2499, icon: '👟' },
  { name: 'Sports Shoes', price: 3299, icon: '👟' },
  { name: 'Casual Shoes', price: 1999, icon: '👞' },
  { name: 'Formal Shoes', price: 2799, icon: '👞' },
  { name: 'Boots', price: 3999, icon: '🥾' },
  { name: 'Loafers', price: 2199, icon: '👞' },
  { name: 'Gym Shoes', price: 2699, icon: '👟' },
  { name: 'Football Shoes', price: 3499, icon: '👟' },
  { name: 'Hiking Boots', price: 4299, icon: '🥾' },
  { name: 'Slippers', price: 699, icon: '🩴' },
  { name: 'Walking Shoes', price: 1799, icon: '👟' },
];

export default function Mens() {
  return (
    <div className="container text-center py-4 mens-page">
      <img src={brand} alt="Mens banner" className="banner mb-3" />
      <h1>Men's Collection</h1>
      <p>Sports wear for men</p>

      <div className="row g-3">
        {items.map((item) => (
          <div className="col-6 col-md-4" key={item.name}>
            <div className="card h-100 p-3">
              <div className="icon">{item.icon}</div>
              <h5>{item.name}</h5>
              <p>₹{item.price}</p>
              <button
                className="btn btn-dark"
                onClick={() => alert(item.name + ' added to cart')}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}