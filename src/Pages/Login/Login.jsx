import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import Input from '../components/Input/Input';
import Button from '../components/Button';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setUser(formData);
      navigate('/home');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 className="login-title">Welcome! Please Login</h2>
        <form onSubmit={handleSubmit}>
          <Input 
            label="Name" 
            placeholder="Enter your name" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            required 
          />
          <Input 
            label="Email" 
            type="email" 
            placeholder="Enter your email" 
            value={formData.email} 
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
            required 
          />
          <Input 
            label="Phone Number" 
            type="tel" 
            placeholder="Enter your phone number" 
            value={formData.phone} 
            onChange={(e) => setFormData({...formData, phone: e.target.value})} 
            required 
          />
          <Button text="Login" type="submit" className="btn-full" />
        </form>
      </div>
    </div>
  );
};

export default Login;