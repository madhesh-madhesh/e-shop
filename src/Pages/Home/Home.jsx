import React, { useState, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import Navbar from '../components/Navbar';
import ProductGrid from '../components/ProductGrid';
import './Home.css';

const Home = () => {
  const { user } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState('home');

  if (!user) return <Navigate to="/" />;

  return (
    <div className="home-container">
      <Navbar setActiveSection={setActiveSection} />
      
      <div className="home-content">
        {activeSection === 'home' && (
          <div className="section-view">
            <h1>Welcome back, {user.name}!</h1>
            <p>Use the navigation bar above to explore our application.</p>
          </div>
        )}

        {activeSection === 'menu' && (
          <div className="section-view">
            <h2>Our Products</h2>
            <ProductGrid />
          </div>
        )}

        {activeSection === 'filter' && (
          <div className="section-view">
            <h2>Filter Products</h2>
            <p className="placeholder-text">Filtering functionality coming soon!</p>
          </div>
        )}

        {activeSection === 'about us' && (
          <div className="section-view about-section">
            <h2>About Us</h2>
            <p>We are a leading e-commerce provider dedicated to delivering high-quality gadgets directly to your doorstep. Founded with passion, we prioritize customer satisfaction and reliable tech above all else.</p>
          </div>
        )}

        {activeSection === 'contact us' && (
          <div className="section-view">
            <h2>Contact Us</h2>
            <p>Have questions? Email us at: <strong className="email-highlight">support@ecommercecompany.com</strong></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;