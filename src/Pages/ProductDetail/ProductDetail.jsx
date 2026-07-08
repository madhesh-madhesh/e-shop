import React, { useContext } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AppContext } from '../../Context/AppContext'
import Button from '../../components/Button/Button';
import './ProductDetail.css';

const ProductDetail = () => {
  const { selectedProduct } = useContext(AppContext);
  const navigate = useNavigate();

  if (!selectedProduct) return <Navigate to="/home" />;

  return (
    <div className="detail-wrapper">
      <div className="success-card">
        <h2 className="success-message">🎉 You successfully purchased the product!</h2>
        <hr className="divider" />
        <h3 className="detail-name">{selectedProduct.name}</h3>
        <p className="detail-price">{selectedProduct.price}</p>
        <p className="detail-desc">{selectedProduct.description}</p>
        
        <Button 
          text="Go Back to Shop" 
          onClick={() => navigate('/home')} 
          className="btn-secondary back-btn" 
        />
      </div>
    </div>
  );
};

export default ProductDetail;