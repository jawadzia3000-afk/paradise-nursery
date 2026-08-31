import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  removeItem,
  incrementQuantity,
  decrementQuantity,
} from '../CartSlice';
import './CartItem.css';

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItemsInCart = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const calculateTotalCost = (item) => item.price * item.quantity;

  const calculateTotalAmount = () =>
    cartItems.reduce((total, item) => total + calculateTotalCost(item), 0);

  const handleIncrement = (name) => dispatch(incrementQuantity(name));
  const handleDecrement = (name) => dispatch(decrementQuantity(name));
  const handleDelete = (name) => dispatch(removeItem(name));

  const handleCheckout = () => {
    alert('Checkout functionality is coming soon!');
  };

  return (
    <div className="cart-page">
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

      <div className="cart-content">
        <h2>Your Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <p className="empty-cart-message">
            Your cart is empty. Head back to the plant shop to add some greenery!
          </p>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.name}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-thumbnail"
                  />
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p className="unit-price">
                      Unit Price: ${item.price.toFixed(2)}
                    </p>
                    <div className="quantity-controls">
                      <button onClick={() => handleDecrement(item.name)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => handleIncrement(item.name)}>
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">
                    <p>${calculateTotalCost(item).toFixed(2)}</p>
                    <button
                      className="delete-button"
                      onClick={() => handleDelete(item.name)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Total: ${calculateTotalAmount().toFixed(2)}</h3>
              <div className="cart-actions">
                <Link to="/products" className="continue-shopping-button">
                  Continue Shopping
                </Link>
                <button className="checkout-button" onClick={handleCheckout}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;
