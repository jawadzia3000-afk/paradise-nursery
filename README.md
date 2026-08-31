# Paradise Nursery 🌿

**Paradise Nursery** is a dynamic React + Redux shopping cart web application built for an online plant shop. The app lets users browse a curated catalog of houseplants organized into categories, view plant details (thumbnail, name, description, and price), add plants to a shopping cart, and manage the cart by adjusting quantities or removing items — all with real-time cart total calculations.

## Project Overview

This is the final capstone project for the React course. It combines everything learned in the earlier practice projects — component composition, React Router navigation, and Redux Toolkit state management — into a complete, functional e-commerce experience.

## Features

- **Landing Page** – Paradise Nursery branding with a background hero image and a "Get Started" button that takes users into the store.
- **About Us** – A short section describing the company's mission and values.
- **Product Listing Page** – Plants grouped into at least three categories, each with a thumbnail, name, and price, and an "Add to Cart" button.
- **Shopping Cart** – Displays each item's thumbnail, name, unit price, quantity controls, per-item subtotal, and the overall cart total.
- **Dynamic Navbar** – Persistent navigation bar with links to Home, Plants, and Cart, plus a live-updating cart item counter.
- **Checkout** – A "Coming Soon" placeholder for the checkout flow.

## Tech Stack

- React (Vite)
- Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- React Router (`react-router-dom`)
- CSS3

## Project Structure

```
paradise-nursery/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── store.js
│   ├── CartSlice.jsx
│   └── components/
│       ├── AboutUs.jsx
│       ├── AboutUs.css
│       ├── ProductList.jsx
│       ├── ProductList.css
│       ├── CartItem.jsx
│       └── CartItem.css
├── package.json
└── README.md
```

## Getting Started

```bash
npm install
npm run dev
```

## Author

Paradise Nursery – React Final Capstone Project
