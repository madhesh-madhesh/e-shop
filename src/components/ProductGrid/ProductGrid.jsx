import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import Button from './Button';
import './ProductGrid.css';

const dummyProducts = [
  { id: 1, name: 'Wireless Headphones', price: '$99.99', description: 'High-quality sound with noise cancellation.' },
  { id: 2, name: 'Smart Watch', price: '$149.99', description: 'Track your fitness and notifications seamlessly.' },
  { id: 3, name: 'Gaming Mouse', price: '$49.99', description: 'Ergonomic design with customizable RGB lighting.' },
];

const ProductGrid = () => {
  const { setSelectedProduct } = useContext(AppContext);
  const navigate = useNavigate();

  const handlePurchase = (product) => {
    setSelectedProduct(product);
    navigate('/product-detail');
  };

  return (
    <div className="product-grid">
      {dummyProducts.map((product) => (
        <div key={product.id} className="product-card">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-price">{product.price}</p>
          <Button text="Purchase" onClick={() => handlePurchase(product)} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;