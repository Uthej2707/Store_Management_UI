import React from "react";
import { useLocation } from "react-router-dom";

function OrderSuccessPage() {

    const location = useLocation();

    const { payment, order } = location.state || {};

    if (!payment || !order) {
        return <h2>No Payment Details Found</h2>;
    }

    return (

        <div className="success-container">

            <h1>Order Placed Successfully</h1>

            <h3>Payment Successful</h3>

            <p>
                <strong>Order ID:</strong>
                {order.orderId}
            </p>

            <p>
                <strong>Payment ID:</strong>
                {payment.id}
            </p>

            <p>
                <strong>Amount Paid:</strong>
                ${payment.amount}
            </p>

            <p>
                <strong>Status:</strong>
                {payment.status}
            </p>

        </div>
    );
}

export default OrderSuccessPage;