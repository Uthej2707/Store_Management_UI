import React, {
    useEffect,
    useState
} from "react";

import {
    getOrdersByUsername,
    cancelOrder
} from "../services/api";

import { toast } from "react-toastify";

import LoadingSpinner from "../components/LoadingSpinner";

function OrdersPage() {

    // ================= STATE =================

    const [orders, setOrders] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const username =
        localStorage.getItem(
            "username"
        );

    // ================= EFFECT =================

    useEffect(() => {

        fetchOrders();

    }, []);

    // ================= FETCH =================

    const fetchOrders = async () => {

        try {

            setLoading(true);

            const response =
                await getOrdersByUsername(
                    username
                );

            console.log(
                "ORDERS RESPONSE:",
                response.data
            );

            setOrders(
                response.data.data || []
            );

        } catch (error) {

            console.error(
                "Error fetching orders",
                error
            );

            toast.error(
                "Failed to load orders"
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= CANCEL =================

    const handleCancelOrder = async (
        orderId
    ) => {

        try {

            await cancelOrder(orderId);

            // SUCCESS TOAST

            toast.success(
                "Order cancelled successfully"
            );

            // REFRESH

            fetchOrders();

        } catch (error) {

            console.error(
                "Cancel order failed",
                error
            );

            // ERROR TOAST

            toast.error(
                "Failed to cancel order"
            );
        }
    };

    // ================= LOADING =================

    if (loading) {

        return <LoadingSpinner />;
    }

    // ================= EMPTY =================

    if (orders.length === 0) {

        return (

            <div className="empty-cart">

                <h2>
                    No orders found
                </h2>

                <p>
                    Place orders to view them here.
                </p>

            </div>
        );
    }

    // ================= UI =================

    return (

        <div className="page-container">

            <h2>
                Your Orders
            </h2>

            {orders.map((order) => (

                <div
                    key={order.orderId}
                    className="cart-item-card"
                    style={{
                        marginBottom: "20px"
                    }}
                >

                    {/* ================= LEFT ================= */}

                    <div className="cart-item-info">

                        <h3>
                            Order #{order.orderId}
                        </h3>

                        <p>

                            Status:

                            <strong>
                                {" "}
                                {order.status}
                            </strong>

                        </p>

                        <p>

                            Total Amount:

                            <strong>
                                {" "}
                                $
                                {order.totalAmount}
                            </strong>

                        </p>

                        <h4>
                            Items
                        </h4>

                        {order.items.map(
                            (item, index) => (

                                <div key={index}>

                                    <p>

                                        {item.productName}

                                        {" - "}

                                        Qty:
                                        {item.quantity}

                                        {" - "}

                                        $

                                        {item.price}

                                    </p>

                                </div>
                            )
                        )}

                    </div>

                    {/* ================= RIGHT ================= */}

                    <div>

                        {order.status !==
                            "CANCELLED" && (

                            <button
                                className="btn-danger"
                                onClick={() =>
                                    handleCancelOrder(
                                        order.orderId
                                    )
                                }
                            >
                                Cancel Order
                            </button>
                        )}

                    </div>

                </div>
            ))}

        </div>
    );
}

export default OrdersPage;