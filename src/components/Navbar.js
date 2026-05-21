import React from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import { useCart } from "../context/CartContext";

function Navbar() {

    const navigate = useNavigate();

    // ================= AUTH =================

    const {
        role,
        logout
    } = useAuth();

    // ================= CART =================

    const {
        totalItems
    } = useCart();

    // ================= USER =================

    const username =
        localStorage.getItem("username");

    // ================= ROLE CHECKS =================

    const isAdmin =
        role === "ROLE_ADMIN";

    const isUser =
        role === "ROLE_USER";

    // ================= LOGOUT =================

    const handleLogout = () => {

        logout();

        localStorage.removeItem(
            "username"
        );

        navigate("/");
    };

    return (

        <nav className="navbar">

            {/* ================= LEFT ================= */}

            <div className="navbar-left">

                <h1>
                    Store Management System
                </h1>

            </div>

            {/* ================= RIGHT ================= */}

            <div className="navbar-right">

                {/* ================= ADMIN MENU ================= */}

                {isAdmin && (

                    <>

                        <Link to="/admin">
                            Dashboard
                        </Link>

                        <Link to="/admin/products">
                            Manage Products
                        </Link>

                        <Link to="/products">
                            View Store
                        </Link>

                    </>

                )}

                {/* ================= USER MENU ================= */}

                {isUser && (

                    <>

                        <Link to="/products">
                            Products
                        </Link>

                        <Link to="/cart">

                            Cart ({totalItems})

                        </Link>

                        <Link to="/orders">
                            Orders
                        </Link>

                    </>

                )}

                {/* ================= USER INFO ================= */}

                <span className="username-text">

                    Logged in as:

                    <strong>
                        {" "}{username}
                    </strong>

                </span>

                {/* ================= LOGOUT ================= */}

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;