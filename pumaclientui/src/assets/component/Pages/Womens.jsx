import React from 'react';
import hero from '../../logo2.jpg';
import '../../../style.css';

const items = [
  { name: 'Heels', price: 2499, icon: '👠' },
  { name: 'Sandals', price: 1299, icon: '👡' },
  { name: 'Flats', price: 999, icon: '🥿' },
  { name: 'Boots', price: 3499, icon: '👢' },
  { name: 'Sneakers', price: 2299, icon: '👟' },
  { name: 'Running Shoes', price: 2799, icon: '👟' },
  { name: 'Wedges', price: 1899, icon: '👡' },
  { name: 'Ballet Shoes', price: 1199, icon: '🩰' },
  { name: 'Party Heels', price: 2999, icon: '👠' },
  { name: 'Ankle Boots', price: 3199, icon: '👢' },
  { name: 'Flip Flops', price: 499, icon: '🩴' },
  { name: 'Loafers', price: 1599, icon: '🥿' },
];

export default function Womens() {
  return (
    <div className="container text-center py-4 mens-page">
      <img src={hero} alt="Womens banner" className="banner mb-3" />
      <h1>Women's Collection</h1>
      <p>Shoes for women</p>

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