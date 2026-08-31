import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from '../CartSlice';
import './ProductList.css';

const plantCategories = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=400&q=80',
        description: 'A hardy plant known for removing toxins from the air.',
        price: 15,
      },
      {
        name: 'Spider Plant',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=400&q=80',
        description: 'Easy to grow and great at filtering indoor air.',
        price: 12,
      },
      {
        name: 'Peace Lily',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=400&q=80',
        description: 'Elegant white blooms and excellent air-purifying power.',
        price: 18,
      },
      {
        name: 'Boston Fern',
        image: 'https://images.unsplash.com/photo-1591958911259-bee2173bdccc?auto=format&fit=crop&w=400&q=80',
        description: 'Lush, feathery fronds that thrive in humid rooms.',
        price: 14,
      },
      {
        name: 'Areca Palm',
        image: 'https://images.unsplash.com/photo-1616500163246-5e4fdb4e9c1c?auto=format&fit=crop&w=400&q=80',
        description: 'A graceful palm that adds a tropical feel indoors.',
        price: 22,
      },
      {
        name: 'Rubber Plant',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80',
        description: 'Glossy, broad leaves that purify air effectively.',
        price: 20,
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?auto=format&fit=crop&w=400&q=80',
        description: 'Calming fragrance perfect for relaxation.',
        price: 16,
      },
      {
        name: 'Jasmine',
        image: 'https://images.unsplash.com/photo-1567696911980-2eed69a46042?auto=format&fit=crop&w=400&q=80',
        description: 'Sweetly scented flowers that bloom at night.',
        price: 19,
      },
      {
        name: 'Rosemary',
        image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=400&q=80',
        description: 'A fragrant herb great for cooking and decor.',
        price: 10,
      },
      {
        name: 'Mint',
        image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=400&q=80',
        description: 'Refreshing scent and easy to grow indoors.',
        price: 8,
      },
      {
        name: 'Eucalyptus',
        image: 'https://images.unsplash.com/photo-1509937528035-ad76254b0356?auto=format&fit=crop&w=400&q=80',
        description: 'Fresh, invigorating aroma with striking foliage.',
        price: 17,
      },
      {
        name: 'Gardenia',
        image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=400&q=80',
        description: 'Rich, creamy blooms with a signature perfume.',
        price: 21,
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image: 'https://images.unsplash.com/photo-1632207691143-0c1b4c9c4f4c?auto=format&fit=crop&w=400&q=80',
        description: 'Nearly indestructible and thrives on neglect.',
        price: 18,
      },
      {
        name: 'Pothos',
        image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b3f?auto=format&fit=crop&w=400&q=80',
        description: 'Trailing vines that tolerate low light beautifully.',
        price: 11,
      },
      {
        name: 'Succulent Mix',
        image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=400&q=80',
        description: 'A colorful assortment needing minimal watering.',
        price: 13,
      },
      {
        name: 'Cast Iron Plant',
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=80',
        description: 'Extremely tough and forgiving for any home.',
        price: 15,
      },
      {
        name: 'Aloe Vera',
        image: 'https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?auto=format&fit=crop&w=400&q=80',
        description: 'Soothing gel-filled leaves with easy upkeep.',
        price: 9,
      },
      {
        name: 'Dracaena',
        image: 'https://images.unsplash.com/photo-1598880940371-c756e015d7d6?auto=format&fit=crop&w=400&q=80',
        description: 'Striking striped leaves that need little care.',
        price: 16,
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [addedItems, setAddedItems] = useState({});

  const totalItemsInCart = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div className="product-list-page">
      <nav className="navbar">
        <div className="navbar-brand">🌿 Paradise Nursery</div>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/products">Plants</Link>
          <Link to="/cart" className="cart-link">
            🛒 Cart
            <span className="cart-count">{totalItemsInCart}</span>
          </Link>
        </div>
      </nav>

      <div className="product-list-content">
        {plantCategories.map((categoryGroup) => (
          <div key={categoryGroup.category} className="category-section">
            <h2 className="category-title">{categoryGroup.category}</h2>
            <div className="plant-grid">
              {categoryGroup.plants.map((plant) => (
                <div className="plant-card" key={plant.name}>
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="plant-thumbnail"
                  />
                  <h3>{plant.name}</h3>
                  <p className="plant-description">{plant.description}</p>
                  <p className="plant-price">${plant.price.toFixed(2)}</p>
                  <button
                    className="add-to-cart-button"
                    disabled={!!addedItems[plant.name]}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {addedItems[plant.name] ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
