import React from "react";

import CartPage from "../components/CartPage";

function CartPageView({
    onOrderPlaced
}) {

    return (

        <div className="cart-page-container">

            {/* PAGE HEADER */}

            <div className="cart-header">

                <h2>
                    Shopping Cart
                </h2>

                <p>
                    Review your products
                    and proceed to checkout.
                </p>

            </div>

            {/* CART CONTENT */}

            <div className="cart-content">

                <CartPage
                    onOrderPlaced={
                        onOrderPlaced
                    }
                />

            </div>

        </div>
    );
}

export default CartPageView;