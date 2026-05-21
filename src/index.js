import React from 'react';

import 'react-toastify/dist/ReactToastify.css';

import ReactDOM from 'react-dom/client';

import './index.css';

import App from './App';

import reportWebVitals from './reportWebVitals';

import { BrowserRouter } from "react-router-dom";

// ✅ IMPORT CART PROVIDER
import { CartProvider } from "./context/CartContext";

// ✅ IMPORT AUTH PROVIDER
import { AuthProvider } from "./context/AuthContext";

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(

  <React.StrictMode>

    <BrowserRouter>

      {/* ✅ AUTH CONTEXT */}
      <AuthProvider>

        {/* ✅ CART CONTEXT */}
        <CartProvider>

          <App />

        </CartProvider>

      </AuthProvider>

    </BrowserRouter>

  </React.StrictMode>
);

reportWebVitals();