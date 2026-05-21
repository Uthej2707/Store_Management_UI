import api from "./api";

export const makePayment = async (
    orderId,
    paymentData
) => {

    return api.post(
        `/payments/${orderId}`,
        paymentData,
        {
            headers: {
                role: "CUSTOMER"
            }
        }
    );
};