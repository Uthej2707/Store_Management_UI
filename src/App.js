import React, { useState } from "react";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { ToastContainer } from "react-toastify";

import "./App.css";

// ================= COMPONENTS =================

import Login from "./components/Login";

import Register from "./components/Register";

import Navbar from "./components/Navbar";

import CategoryList from "./components/CategoryList";

import ProductList from "./components/ProductList";

import ProductForm from "./components/ProductForm";

import AdminDashboard from "./components/AdminDashboard";

// ================= PAGES =================

import PaymentPage from "./pages/PaymentPage";

import OrderSuccessPage from "./pages/OrderSuccessPage";

import ProductsPage from "./pages/ProductsPage";

import CartPageView from "./pages/CartPageView";

import OrdersPage from "./pages/OrdersPage";

// ================= AUTH =================

import { useAuth } from "./context/AuthContext";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {

  // ================= STATE =================

  const [showRegister, setShowRegister] =
    useState(false);

  const [refreshProducts, setRefreshProducts] =
    useState(false);

  // ================= AUTH =================

  const {
    token,
    role
  } = useAuth();

  // ================= ROLE =================

  const isAdmin =
    role === "ROLE_ADMIN";

  // ================= NOT LOGGED IN =================

  if (!token) {

    return (

      <div className="app">

        <div className="auth-container">

          <h1>
            Store Management System
          </h1>

          {showRegister ? (

            <Register
              onRegisterSuccess={() =>
                setShowRegister(false)
              }
              onBackToLogin={() =>
                setShowRegister(false)
              }
            />

          ) : (

            <>

              <Login />

              <p>

                New customer?{" "}

                <button
                  onClick={() =>
                    setShowRegister(true)
                  }
                >
                  Register here
                </button>

              </p>

              <p>
                Owner/Admin?
                Login using admin credentials.
              </p>

            </>
          )}

        </div>

        {/* ================= TOAST ================= */}

        <ToastContainer
          position="top-right"
          autoClose={3000}
        />

      </div>
    );
  }

  // ================= LOGGED IN =================

  return (

    <div className="app">

      {/* ================= NAVBAR ================= */}

      <Navbar />

      {/* ================= CONTENT ================= */}

      <div className="dashboard-container">

        <Routes>

          {/* ================= HOME ================= */}

          <Route
            path="/"
            element={
              isAdmin
                ? <Navigate to="/admin" />
                : <Navigate to="/products" />
            }
          />

          {/* ================= ADMIN ================= */}

          <Route
            path="/admin"
            element={

              <ProtectedRoute
                allowedRoles={["ROLE_ADMIN"]}
              >

                <>

                  {/* ================= ANALYTICS ================= */}

                  <AdminDashboard />

                  {/* ================= CATEGORY ================= */}

                  <CategoryList />

                  {/* ================= PRODUCT FORM ================= */}

                  <ProductForm
                    onProductAdded={() =>
                      setRefreshProducts(
                        prev => !prev
                      )
                    }
                  />

                  {/* ================= PRODUCT TABLE ================= */}

                  <ProductList
                    refreshProducts={
                      refreshProducts
                    }
                  />

                </>

              </ProtectedRoute>
            }
          />

          {/* ================= ADMIN PRODUCTS ================= */}

          <Route
            path="/admin/products"
            element={

              <ProtectedRoute
                allowedRoles={["ROLE_ADMIN"]}
              >

                <>

                  <ProductForm
                    onProductAdded={() =>
                      setRefreshProducts(
                        prev => !prev
                      )
                    }
                  />

                  <ProductList
                    refreshProducts={
                      refreshProducts
                    }
                  />

                </>

              </ProtectedRoute>
            }
          />

          {/* ================= PRODUCTS ================= */}

          <Route
            path="/products"
            element={

              <ProtectedRoute
                allowedRoles={[
                  "ROLE_USER",
                  "ROLE_ADMIN"
                ]}
              >

                <ProductsPage
                  refreshProducts={
                    refreshProducts
                  }
                />

              </ProtectedRoute>
            }
          />

          {/* ================= CART ================= */}

          <Route
            path="/cart"
            element={

              <ProtectedRoute
                allowedRoles={[
                  "ROLE_USER"
                ]}
              >

                <CartPageView
                  onOrderPlaced={() =>
                    setRefreshProducts(
                      prev => !prev
                    )
                  }
                />

              </ProtectedRoute>
            }
          />

          {/* ================= ORDERS ================= */}

          <Route
            path="/orders"
            element={

              <ProtectedRoute
                allowedRoles={[
                  "ROLE_USER"
                ]}
              >

                <OrdersPage />

              </ProtectedRoute>
            }
          />

          {/* ================= PAYMENT ================= */}

          <Route
            path="/payment"
            element={

              <ProtectedRoute
                allowedRoles={[
                  "ROLE_USER"
                ]}
              >

                <PaymentPage />

              </ProtectedRoute>
            }
          />

          {/* ================= ORDER SUCCESS ================= */}

          <Route
            path="/order-success"
            element={

              <ProtectedRoute
                allowedRoles={[
                  "ROLE_USER"
                ]}
              >

                <OrderSuccessPage />

              </ProtectedRoute>
            }
          />

        </Routes>

      </div>

      {/* ================= TOAST ================= */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

    </div>
  );
}

export default App;