import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import { useCart } from "../context/CartContext";

import { createOrder } from "../services/api";

function CartPage({
    onOrderPlaced
}) {

    const navigate = useNavigate();

    // ================= LOADING =================

    const [loading, setLoading] =
        useState(false);

    // ================= CART =================

    const {

        cartItems,

        removeFromCart,

        totalAmount,

        clearCart,

        increaseQuantity,

        decreaseQuantity,

        totalItems

    } = useCart();

    // ================= PLACE ORDER =================

    const handlePlaceOrder = async () => {

        try {

            setLoading(true);

            const payload = {

                customerName:

                    localStorage.getItem(
                        "username"
                    ) || "Customer",

                items:

                    cartItems.map((item) => ({

                        productId:
                            item.id,

                        quantity:
                            item.quantity
                    }))
            };

            console.log(
                "ORDER PAYLOAD:",
                payload
            );

            const response =
                await createOrder(payload);

            console.log(
                "ORDER RESPONSE:",
                response.data
            );

            const orderData =
                response.data.data;

            // SUCCESS TOAST

            toast.success(
                "Order placed successfully"
            );

            // REFRESH PRODUCTS

            if (onOrderPlaced) {

                onOrderPlaced();
            }

            // CLEAR CART

            clearCart();

            // NAVIGATE PAYMENT

            navigate("/payment", {

                state: {
                    order: orderData
                }
            });

        } catch (error) {

            console.error(
                "ORDER ERROR:",
                error
            );

            toast.error(
                "Failed to place order"
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= EMPTY CART =================

    if (cartItems.length === 0) {

        return (

            <div className="empty-cart">

                <h2>
                    Your cart is empty
                </h2>

                <p>
                    Add products to continue shopping.
                </p>

            </div>
        );
    }

    // ================= CART UI =================

    return (

        <div className="cart-layout">

            {/* ================= LEFT SIDE ================= */}

            <div className="cart-items-section">

                {cartItems.map((item) => (

                    <div
                        key={item.id}
                        className="cart-item-card"
                    >

                        {/* PRODUCT INFO */}

                        <div className="cart-item-info">

                            <h3>
                                {item.name}
                            </h3>

                            <p>
                                Price:
                                {" "}
                                ${item.price}
                            </p>

                            <p>
                                Subtotal:
                                {" "}
                                $
                                {(
                                    item.price *
                                    item.quantity
                                ).toFixed(2)}
                            </p>

                        </div>

                        {/* ================= ACTIONS ================= */}

                        <div className="cart-actions">

                            {/* QUANTITY */}

                            <div
                                className="quantity-controls"
                            >

                                <button
                                    onClick={() =>
                                        decreaseQuantity(
                                            item.id
                                        )
                                    }
                                >
                                    -
                                </button>

                                <span>
                                    {item.quantity}
                                </span>

                                <button
                                    onClick={() =>
                                        increaseQuantity(
                                            item.id
                                        )
                                    }
                                >
                                    +
                                </button>

                            </div>

                            {/* REMOVE */}

                            <button
                                className="btn-danger"
                                onClick={() =>
                                    removeFromCart(
                                        item.id
                                    )
                                }
                            >
                                Remove
                            </button>

                        </div>

                    </div>
                ))}

            </div>

            {/* ================= RIGHT SIDE ================= */}

            <div className="order-summary">

                <h2>
                    Order Summary
                </h2>

                <div className="summary-row">

                    <span>
                        Total Items
                    </span>

                    <span>
                        {totalItems}
                    </span>

                </div>

                <div className="summary-row">

                    <span>
                        Total Amount
                    </span>

                    <span>
                        $
                        {totalAmount.toFixed(2)}
                    </span>

                </div>

                {/* ================= CHECKOUT ================= */}

                <button
                    className="checkout-btn"
                    onClick={handlePlaceOrder}
                    disabled={loading}
                >

                    {loading
                        ? "Processing..."
                        : "Proceed To Payment"}

                </button>

            </div>

        </div>
    );
}

export default CartPage;