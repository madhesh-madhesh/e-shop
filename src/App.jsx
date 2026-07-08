import React, {usestate} from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// CHANGED: Imported AppProvider instead of AppContext
import {AppProvider} from '../../Context/AppContext';
import Button from './Components/Button/Button';
import Input from './Components/Input/Input';
import Navbar from './Components/Navbar/Navbar'; 
import ProductGrid from './Components/ProductGrid/ProductGrid';
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Login';
import ProductDetail from './Pages/ProductDetail/ProductDetail';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/product-detail" element={<ProductDetail />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;                