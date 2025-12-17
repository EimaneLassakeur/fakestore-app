# FakeStore React App

A modern e-commerce shopping application built with React and Vite, featuring products from the FakeStore API.

## Features

- 🛍️ Browse products from FakeStore API
- 🔍 Filter by category and price range
- 📊 Sort products by price and rating
- 🛒 Shopping cart functionality
- 📱 Responsive design
- ⚡ Fast development with Vite

## Project Structure

```
fakestore-react-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Header with cart badge
│   │   ├── Sidebar.jsx      # Filter sidebar
│   │   ├── ProductCard.jsx  # Individual product card
│   │   └── Cart.jsx         # Shopping cart modal
│   ├── App.jsx              # Main application component
│   ├── App.css              # Application styles
│   └── main.jsx             # Application entry point
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
└── vite.config.js           # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd fakestore-react-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **FakeStore API** - Product data source

## Components

### App.jsx
Main component managing state for products, cart, and filters.

### Header.jsx
Displays the app title and cart badge with item count.

### Sidebar.jsx
Contains category and price range filters.

### ProductCard.jsx
Displays individual product information with "Add to Cart" button.

### Cart.jsx
Modal component showing cart items, quantities, and total price.

## API

This app uses the [FakeStore API](https://fakestoreapi.com/) to fetch product data and categories.
