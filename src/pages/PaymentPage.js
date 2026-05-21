import React, { useState } from "react";

import { makePayment } from "../services/paymentService";

import {
    useNavigate,
    useLocation
} from "react-router-dom";

function PaymentPage() {

    const navigate = useNavigate();

    const location = useLocation();

    // ✅ Order data from cart page
    const order = location.state?.order;

    // ✅ Payment Method
    const [paymentMethod, setPaymentMethod] =
        useState("CARD");

    // ✅ Card Details
    const [cardHolderName, setCardHolderName] =
        useState("");

    const [cardNumber, setCardNumber] =
        useState("");

    // ✅ UI states
    const [loading, setLoading] =
        useState(false);

    const [message, setMessage] =
        useState("");

    // ✅ Payment Handler
    const handlePayment = async () => {

        try {

            setLoading(true);

            // ✅ Backend payload
            const payload = {

                cardHolderName,

                cardNumber
            };

            console.log(
                "PAYMENT PAYLOAD:",
                payload
            );

            // ✅ API Call
            const response =
                await makePayment(
                    order.orderId,
                    payload
                );

            console.log(
                "PAYMENT RESPONSE:",
                response.data
            );

            setMessage(
                "Payment Successful"
            );

            // ✅ Navigate to success page
            navigate("/order-success", {

                state: {

                    payment: response.data,

                    order: order
                }
            });

        } catch (error) {

            console.error(
                "PAYMENT ERROR:",
                error
            );

            setMessage(
                "Payment Failed"
            );

        } finally {

            setLoading(false);
        }
    };

    // ✅ Safety check
    if (!order) {

        return <h2>No Order Found</h2>;
    }

    return (

        <div
            className="payment-container"
            style={{
                padding: "20px"
            }}
        >

            <h2>Payment Page</h2>

            {/* ✅ Order Summary */}
            <div
                className="order-summary"
                style={{
                    marginTop: "20px"
                }}
            >

                <h3>Order Summary</h3>

                <p>
                    <strong>Order ID:</strong>
                    {" "}
                    {order.orderId}
                </p>

                <p>
                    <strong>Total Amount:</strong>
                    {" "}
                    ${order.totalAmount}
                </p>

            </div>

            {/* ✅ Payment Method */}
            <div
                className="payment-method"
                style={{
                    marginTop: "20px"
                }}
            >

                <label>
                    Select Payment Method
                </label>

                <br />

                <select
                    value={paymentMethod}
                    onChange={(e) =>
                        setPaymentMethod(
                            e.target.value
                        )
                    }
                    style={{
                        padding: "10px",
                        marginTop: "5px"
                    }}
                >
                    <option value="CARD">
                        Card
                    </option>

                    <option value="UPI">
                        UPI
                    </option>

                    <option value="CASH">
                        Cash
                    </option>

                </select>

            </div>

            {/* ✅ Card Holder Name */}
            <div
                style={{
                    marginTop: "20px"
                }}
            >

                <label>
                    Card Holder Name
                </label>

                <br />

                <input
                    type="text"
                    value={cardHolderName}
                    onChange={(e) =>
                        setCardHolderName(
                            e.target.value
                        )
                    }
                    placeholder="Enter Card Holder Name"
                    style={{
                        padding: "10px",
                        width: "300px",
                        marginTop: "5px"
                    }}
                />

            </div>

            {/* ✅ Card Number */}
            <div
                style={{
                    marginTop: "20px"
                }}
            >

                <label>
                    Card Number
                </label>

                <br />

                <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) =>
                        setCardNumber(
                            e.target.value
                        )
                    }
                    placeholder="Enter Card Number"
                    style={{
                        padding: "10px",
                        width: "300px",
                        marginTop: "5px"
                    }}
                />

            </div>

            {/* ✅ Pay Button */}
            <button
                onClick={handlePayment}
                disabled={loading}
                style={{
                    marginTop: "25px",
                    padding: "12px 20px"
                }}
            >

                {loading
                    ? "Processing..."
                    : "Pay Now"}

            </button>

            {/* ✅ Message */}
            {message && (

                <p
                    style={{
                        marginTop: "20px"
                    }}
                >
                    {message}
                </p>
            )}

        </div>
    );
}

export default PaymentPage;