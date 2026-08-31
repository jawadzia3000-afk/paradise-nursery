import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="landing-title">Paradise Nursery</h1>
        <p className="landing-subtitle">Where Green Meets Serenity</p>
        <p className="landing-description">
          Discover a curated collection of houseplants that bring life, color, and
          fresh air into your home. From air-purifying favorites to low-maintenance
          greenery, Paradise Nursery has the perfect plant for every space.
        </p>
        <button
          className="get-started-button"
          onClick={() => navigate('/products')}
        >
          Get Started
        </button>
      </div>
      <AboutUs />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
